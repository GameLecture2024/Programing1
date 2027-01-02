window.DigimonGame = window.DigimonGame || {};

class BattleEngine {
  constructor(container) {
    this.container = container;
    this.Data = window.DigimonGame.Data;

    this.scene = null;
    this.camera = null;
    this.renderer = null;

    this.arenaSize = 44;
    this.player = null;
    this.enemies = [];
    this.projectiles = [];
    this.particles = [];

    this.wave = 1;
    this.score = 0;
    this.isGameOver = false;
    this.onBanner = null;

    this.initThree();
    this.buildArena();
  }

  initThree() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x090d16);
    this.scene.fog = new THREE.FogExp2(0x090d16, 0.015);

    const aspect = window.innerWidth / window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(48, aspect, 0.1, 200);
    this.camera.position.set(0, 26, 18);
    this.camera.lookAt(0, 0, 0);

    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.container.appendChild(this.renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 0.65);
    this.scene.add(ambient);

    const dirLight = new THREE.DirectionalLight(0x7dd3fc, 0.95);
    dirLight.position.set(15, 30, 15);
    dirLight.castShadow = true;
    this.scene.add(dirLight);

    window.addEventListener("resize", () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });
  }

  buildArena() {
    const floorGeo = new THREE.PlaneGeometry(this.arenaSize, this.arenaSize);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.8
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.scene.add(floor);

    const grid = new THREE.GridHelper(this.arenaSize, 22, 0x0284c7, 0x1e293b);
    grid.position.y = 0.02;
    this.scene.add(grid);
  }

  createDigimonMesh(digimonSpec, isEnemy = false) {
    const group = new THREE.Group();

    digimonSpec.visualParts.forEach((part) => {
      let geo;
      if (part.type === "box") {
        geo = new THREE.BoxGeometry(...part.size);
      } else if (part.type === "sphere") {
        geo = new THREE.SphereGeometry(...part.size);
      } else if (part.type === "cone") {
        geo = new THREE.ConeGeometry(...part.size);
      }
      const mat = new THREE.MeshStandardMaterial({ color: part.color });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(...part.pos);
      mesh.castShadow = true;
      group.add(mesh);
    });

    const ringGeo = new THREE.RingGeometry(0.9, 1.15, 24);
    const ringMat = new THREE.MeshBasicMaterial({
      color: isEnemy ? 0xf43f5e : 0x38bdf8,
      side: THREE.DoubleSide
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.05;
    group.add(ring);

    group.scale.setScalar(digimonSpec.scale || 1.0);
    return group;
  }

  spawnPlayer(digimonId) {
    const prevPos = this.player ? this.player.mesh.position.clone() : new THREE.Vector3(0, 0, 0);
    const prevEvo = this.player ? this.player.evoGauge : 0;

    if (this.player) {
      this.scene.remove(this.player.mesh);
    }

    const spec = this.Data.DIGIMON_DB[digimonId];
    const mesh = this.createDigimonMesh(spec, false);
    mesh.position.copy(prevPos);
    this.scene.add(mesh);

    this.player = {
      spec,
      mesh,
      hp: spec.maxHp,
      maxHp: spec.maxHp,
      evoGauge: prevEvo,
      basicCd: 0,
      specialCd: 0,
      target: null
    };
  }

  evolvePlayer() {
    if (!this.player || !this.player.spec.evolvesTo) return false;
    if (this.player.evoGauge < 100) return false;

    const nextId = this.player.spec.evolvesTo;
    const nextSpec = this.Data.DIGIMON_DB[nextId];

    this.player.evoGauge = 0;
    this.spawnPlayer(nextId);
    this.spawnExplosion(this.player.mesh.position, 0xfde047, 25);

    if (this.onBanner) {
      this.onBanner(`진화! ${nextSpec.name}!!`);
    }
    return true;
  }

  spawnWave(waveNum) {
    this.wave = waveNum;
    const count = 2 + waveNum;
    const half = this.arenaSize / 2 - 3;

    for (let i = 0; i < count; i++) {
      const pool = this.Data.ENEMY_POOL;
      const randId = pool[Math.floor(Math.random() * pool.length)];
      const spec = this.Data.DIGIMON_DB[randId];
      const mesh = this.createDigimonMesh(spec, true);

      const angle = (Math.PI * 2 * i) / count + Math.random();
      mesh.position.set(Math.cos(angle) * half, 0, Math.sin(angle) * half);
      this.scene.add(mesh);

      const hpScale = 1 + (waveNum - 1) * 0.25;
      this.enemies.push({
        spec,
        mesh,
        hp: Math.round(spec.maxHp * hpScale),
        maxHp: Math.round(spec.maxHp * hpScale),
        attackCd: 1.0 + Math.random()
      });
    }
  }

  findNearestEnemy() {
    if (!this.player || this.enemies.length === 0) return null;
    let nearest = null;
    let minDist = Infinity;

    for (const enemy of this.enemies) {
      const d = this.player.mesh.position.distanceTo(enemy.mesh.position);
      if (d < minDist) {
        minDist = d;
        nearest = enemy;
      }
    }
    return nearest;
  }

  fireSkill(attacker, skillKey, isEnemy = false) {
    const skill = this.Data.SKILLS_DB[skillKey];
    if (!skill) return;

    const origin = attacker.mesh.position.clone();
    origin.y = 1.2;

    let dir = new THREE.Vector3(0, 0, 1);
    if (!isEnemy && this.player.target) {
      dir.subVectors(this.player.target.mesh.position, attacker.mesh.position).setY(0).normalize();
    } else if (isEnemy && this.player) {
      dir.subVectors(this.player.mesh.position, attacker.mesh.position).setY(0).normalize();
    }

    attacker.mesh.rotation.y = Math.atan2(dir.x, dir.z);

    const geo = new THREE.SphereGeometry(skill.radius, 10, 10);
    const mat = new THREE.MeshBasicMaterial({ color: skill.color });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.copy(origin);
    this.scene.add(mesh);

    this.projectiles.push({
      mesh,
      dir,
      speed: skill.speed,
      damage: attacker.spec.atk * skill.damageMult,
      attr: attacker.spec.attribute,
      aoe: skill.aoe,
      color: skill.color,
      isEnemy,
      life: 2.0
    });
  }

  triggerSpecialSkill() {
    if (!this.player || this.player.specialCd > 0) return;
    const skillKey = this.player.spec.specialSkill;
    const skill = this.Data.SKILLS_DB[skillKey];
    this.fireSkill(this.player, skillKey, false);
    this.player.specialCd = skill.cooldown;
  }

  calculateDamage(baseDmg, atkAttr, defAttr) {
    const chart = this.Data.ATTRIBUTE_CHART[atkAttr];
    const mult = chart && chart[defAttr] ? chart[defAttr] : 1.0;
    return Math.round(baseDmg * mult);
  }

  spawnExplosion(pos, color, count = 12) {
    for (let i = 0; i < count; i++) {
      const geo = new THREE.BoxGeometry(0.25, 0.25, 0.25);
      const mat = new THREE.MeshBasicMaterial({ color });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.copy(pos);
      mesh.position.y += 1;

      const vel = new THREE.Vector3(
        (Math.random() - 0.5) * 12,
        Math.random() * 8 + 2,
        (Math.random() - 0.5) * 12
      );
      this.scene.add(mesh);
      this.particles.push({ mesh, vel, life: 0.45 });
    }
  }

  update(dt, inputVector) {
    if (this.isGameOver || !this.player) return;

    if (inputVector.lengthSq() > 0) {
      inputVector.normalize();
      this.player.mesh.position.addScaledVector(inputVector, this.player.spec.speed * dt);
      const limit = this.arenaSize / 2 - 1.5;
      this.player.mesh.position.x = THREE.MathUtils.clamp(this.player.mesh.position.x, -limit, limit);
      this.player.mesh.position.z = THREE.MathUtils.clamp(this.player.mesh.position.z, -limit, limit);

      if (!this.player.target) {
        this.player.mesh.rotation.y = Math.atan2(inputVector.x, inputVector.z);
      }
    }

    this.camera.position.x = THREE.MathUtils.lerp(this.camera.position.x, this.player.mesh.position.x, 0.1);
    this.camera.position.z = THREE.MathUtils.lerp(this.camera.position.z, this.player.mesh.position.z + 18, 0.1);
    this.camera.lookAt(this.player.mesh.position.x, 0, this.player.mesh.position.z);

    this.player.target = this.findNearestEnemy();
    this.player.basicCd = Math.max(0, this.player.basicCd - dt);
    this.player.specialCd = Math.max(0, this.player.specialCd - dt);

    if (this.player.target) {
      const dist = this.player.mesh.position.distanceTo(this.player.target.mesh.position);
      if (dist <= this.player.spec.range && this.player.basicCd <= 0) {
        const skillKey = this.player.spec.basicSkill;
        this.fireSkill(this.player, skillKey, false);
        this.player.basicCd = this.Data.SKILLS_DB[skillKey].cooldown;
      }
    }

    for (const enemy of this.enemies) {
      const toPlayer = new THREE.Vector3().subVectors(this.player.mesh.position, enemy.mesh.position).setY(0);
      const dist = toPlayer.length();
      toPlayer.normalize();

      enemy.mesh.rotation.y = Math.atan2(toPlayer.x, toPlayer.z);
      if (dist > 4.5) {
        enemy.mesh.position.addScaledVector(toPlayer, enemy.spec.speed * dt);
      }

      enemy.attackCd -= dt;
      if (dist <= enemy.spec.range && enemy.attackCd <= 0) {
        this.fireSkill(enemy, enemy.spec.basicSkill, true);
        enemy.attackCd = 1.6;
      }
    }

    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.mesh.position.addScaledVector(p.dir, p.speed * dt);
      p.life -= dt;

      let hit = false;
      if (!p.isEnemy) {
        for (let j = this.enemies.length - 1; j >= 0; j--) {
          const e = this.enemies[j];
          if (p.mesh.position.distanceTo(e.mesh.position) < 1.8) {
            hit = true;
            this.applyHitToEnemies(p, e);
            break;
          }
        }
      } else if (p.mesh.position.distanceTo(this.player.mesh.position) < 1.4) {
        hit = true;
        const dmg = this.calculateDamage(p.damage, p.attr, this.player.spec.attribute);
        this.player.hp = Math.max(0, this.player.hp - dmg);
        this.spawnExplosion(this.player.mesh.position, p.color, 6);

        if (this.player.hp <= 0) {
          this.isGameOver = true;
          if (this.onBanner) this.onBanner("GAME OVER - F5로 재시작");
        }
      }

      if (hit || p.life <= 0) {
        this.scene.remove(p.mesh);
        this.projectiles.splice(i, 1);
      }
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const pt = this.particles[i];
      pt.mesh.position.addScaledVector(pt.vel, dt);
      pt.vel.y -= 20 * dt;
      pt.life -= dt;
      if (pt.life <= 0) {
        this.scene.remove(pt.mesh);
        this.particles.splice(i, 1);
      }
    }

    if (this.enemies.length === 0) {
      this.spawnWave(this.wave + 1);
      if (this.onBanner) this.onBanner(`WAVE ${this.wave} 시작!`);
    }
  }

  applyHitToEnemies(proj, directTarget) {
    this.spawnExplosion(proj.mesh.position, proj.color, proj.aoe > 0 ? 18 : 8);

    for (let j = this.enemies.length - 1; j >= 0; j--) {
      const e = this.enemies[j];
      const dist = proj.mesh.position.distanceTo(e.mesh.position);
      if (e === directTarget || (proj.aoe > 0 && dist <= proj.aoe)) {
        const dmg = this.calculateDamage(proj.damage, proj.attr, e.spec.attribute);
        e.hp -= dmg;

        if (this.player.spec.evolvesTo) {
          this.player.evoGauge = Math.min(100, this.player.evoGauge + 12);
        }

        if (e.hp <= 0) {
          this.score += 100 * this.wave;
          this.spawnExplosion(e.mesh.position, 0xf43f5e, 15);
          this.scene.remove(e.mesh);
          this.enemies.splice(j, 1);
        }
      }
    }
  }

  render() {
    this.renderer.render(this.scene, this.camera);
  }
}

window.DigimonGame.BattleEngine = BattleEngine;
