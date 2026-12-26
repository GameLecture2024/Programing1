class FruitSlicerGame {
  constructor(gameData) {
    this.config = gameData.config;
    this.entityData = gameData.entities;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x161925);

    this.camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 100);
    this.camera.position.set(0, 0.5, 9);

    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    document.body.appendChild(this.renderer.domElement);

    this._setupLights();

    this.ui = new DiegeticSwordAndUI(this.scene, this.config.swordMaxJuice);
    this.entities = [];
    this.halves = [];
    this.particles = [];

    this.score = 0;
    this.juice = 0;
    this.feverTimer = 0;
    this.spawnTimer = 0;

    this.pointerDown = false;
    this.prevPointerWorld = new THREE.Vector3();
    this.currPointerWorld = new THREE.Vector3();
    this.pointerVelocity = new THREE.Vector3();
    this.raycaster = new THREE.Raycaster();
    this.slicePlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);

    this._bindEvents();
    this.lastTime = performance.now();
    this.animate = this.animate.bind(this);
    requestAnimationFrame(this.animate);
  }

  _setupLights() {
    this.scene.add(new THREE.AmbientLight(0xffffff, 0.7));
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
    dirLight.position.set(5, 10, 7);
    this.scene.add(dirLight);
  }

  _bindEvents() {
    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });

    const updatePointer = (clientX, clientY) => {
      const ndc = new THREE.Vector2(
        (clientX / window.innerWidth) * 2 - 1,
        -(clientY / window.innerHeight) * 2 + 1
      );
      this.raycaster.setFromCamera(ndc, this.camera);
      const hit = new THREE.Vector3();
      this.raycaster.ray.intersectPlane(this.slicePlane, hit);
      if (hit) {
        this.prevPointerWorld.copy(this.currPointerWorld);
        this.currPointerWorld.copy(hit);
      }
    };

    window.addEventListener('pointerdown', (e) => {
      this.pointerDown = true;
      updatePointer(e.clientX, e.clientY);
      this.prevPointerWorld.copy(this.currPointerWorld);
    });

    window.addEventListener('pointermove', (e) => {
      updatePointer(e.clientX, e.clientY);
      if (this.pointerDown) {
        this._checkSlices();
      }
    });

    window.addEventListener('pointerup', () => {
      this.pointerDown = false;
    });
  }

  _checkSlices() {
    const swipeDir = new THREE.Vector3().subVectors(this.currPointerWorld, this.prevPointerWorld);
    if (swipeDir.length() < 0.08) return;

    const viewDir = new THREE.Vector3(0, 0, -1);
    const planeNormal = new THREE.Vector3().crossVectors(swipeDir, viewDir).normalize();
    if (planeNormal.lengthSq() < 0.01) return;

    for (const entity of this.entities) {
      if (entity.sliced) continue;
      const distToSegment = this._pointToSegmentDist(
        entity.mesh.position,
        this.prevPointerWorld,
        this.currPointerWorld
      );

      if (distToSegment <= entity.data.radius * 1.05) {
        entity.mesh.updateMatrixWorld();
        const result = MeshSlicer.sliceMesh(entity.mesh, this.currPointerWorld, planeNormal);
        if (result) {
          entity.onSlice(this);
          this.scene.remove(entity.mesh);

          const sepImpulse = planeNormal.clone().multiplyScalar(2.4);
          this.halves.push({
            mesh: result.halfA,
            vel: entity.velocity.clone().add(sepImpulse),
            rot: new THREE.Vector3(2, 3, 1)
          });
          this.halves.push({
            mesh: result.halfB,
            vel: entity.velocity.clone().sub(sepImpulse),
            rot: new THREE.Vector3(-2, -3, -1)
          });
          this.scene.add(result.halfA, result.halfB);
        }
      }
    }
  }

  _pointToSegmentDist(p, a, b) {
    const ab = b.clone().sub(a);
    const lenSq = ab.lengthSq();
    if (lenSq === 0) return p.distanceTo(a);
    const t = Math.max(0, Math.min(1, p.clone().sub(a).dot(ab) / lenSq));
    return p.distanceTo(a.clone().addScaledVector(ab, t));
  }

  addScore(amount) {
    const mult = (this.feverTimer > 0 && amount > 0) ? this.config.feverScoreMultiplier : 1;
    this.score = Math.max(0, this.score + amount * mult);
  }

  addJuice(amount) {
    this.juice = Math.max(0, Math.min(this.config.swordMaxJuice, this.juice + amount));
  }

  activateFever() {
    this.feverTimer = this.config.feverDuration;
  }

  triggerPenaltyFlash() {
    this.scene.background.setHex(0x4a151b);
    setTimeout(() => this.scene.background.setHex(0x161925), 180);
  }

  spawnJuiceParticles(origin, color, count) {
    const num = Math.min(18, Math.max(6, Math.floor(count / 2)));
    for (let i = 0; i < num; i++) {
      const p = new JuiceParticle(
        origin,
        color,
        () => this.ui.getTipWorldPosition(),
        null
      );
      this.particles.push(p);
      this.scene.add(p.mesh);
    }
  }

  _spawnEntity() {
    const x = (Math.random() - 0.5) * 6.5;
    const pos = new THREE.Vector3(x, -4.8, 0);
    const vel = new THREE.Vector3(-x * 0.45 + (Math.random() - 0.5), 11.5 + Math.random() * 2.2, 0);
    const entity = EntityFactory.createRandom(this.entityData, pos, vel);
    this.entities.push(entity);
    this.scene.add(entity.mesh);
  }

  animate(now) {
    requestAnimationFrame(this.animate);
    const rawDt = Math.min(0.05, (now - this.lastTime) / 1000);
    this.lastTime = now;

    if (this.feverTimer > 0) {
      this.feverTimer = Math.max(0, this.feverTimer - rawDt);
    }
    const timeScale = this.feverTimer > 0 ? this.config.feverTimeScale : 1.0;
    const dt = rawDt * timeScale;

    this.pointerVelocity.subVectors(this.currPointerWorld, this.prevPointerWorld).divideScalar(Math.max(0.001, rawDt));
    this.ui.updateSwordPosition(this.currPointerWorld, this.pointerVelocity);

    this.spawnTimer += dt;
    if (this.spawnTimer >= this.config.spawnInterval) {
      this.spawnTimer = 0;
      this._spawnEntity();
    }

    for (let i = this.entities.length - 1; i >= 0; i--) {
      const e = this.entities[i];
      if (e.sliced) {
        this.entities.splice(i, 1);
        continue;
      }
      e.update(dt, this.config.gravity);
      if (e.mesh.position.y < -6.5) {
        this.scene.remove(e.mesh);
        this.entities.splice(i, 1);
      }
    }

    for (let i = this.halves.length - 1; i >= 0; i--) {
      const h = this.halves[i];
      h.vel.y += this.config.gravity * dt;
      h.mesh.position.addScaledVector(h.vel, dt);
      h.mesh.rotation.x += h.rot.x * dt;
      h.mesh.rotation.y += h.rot.y * dt;
      if (h.mesh.position.y < -7) {
        this.scene.remove(h.mesh);
        this.halves.splice(i, 1);
      }
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.update(rawDt);
      if (p.done) {
        this.scene.remove(p.mesh);
        this.particles.splice(i, 1);
      }
    }

    this.ui.updateUI(this.score, this.juice, this.feverTimer > 0);
    this.renderer.render(this.scene, this.camera);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  if (!window.THREE) {
    document.getElementById('error-banner').style.display = 'block';
    return;
  }
  new FruitSlicerGame(window.GAME_DATA);
});
