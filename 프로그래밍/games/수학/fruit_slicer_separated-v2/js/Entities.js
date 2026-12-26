class ThrowableObject {
  constructor(data, position, velocity) {
    this.data = data;
    this.velocity = velocity.clone();
    this.angularVelocity = new THREE.Vector3(
      (Math.random() - 0.5) * 6,
      (Math.random() - 0.5) * 6,
      (Math.random() - 0.5) * 6
    );
    this.sliced = false;
    this.mesh = this._createMesh();
    this.mesh.position.copy(position);
    this.mesh.userData.innerColor = data.innerColor;
  }

  _createMesh() {
    let geom;
    if (this.data.geometryType === 'cylinder') {
      geom = new THREE.CylinderGeometry(this.data.radius * 0.7, this.data.radius * 0.7, this.data.radius * 1.5, 20);
    } else {
      geom = new THREE.SphereGeometry(this.data.radius, 24, 18);
    }
    const mat = new THREE.MeshStandardMaterial({
      color: this.data.outerColor,
      roughness: this.data.type === 'obstacle' ? 0.3 : 0.45,
      metalness: this.data.type === 'obstacle' ? 0.7 : 0.1
    });
    return new THREE.Mesh(geom, mat);
  }

  update(dt, gravity) {
    this.velocity.y += gravity * dt;
    this.mesh.position.addScaledVector(this.velocity, dt);
    this.mesh.rotation.x += this.angularVelocity.x * dt;
    this.mesh.rotation.y += this.angularVelocity.y * dt;
    this.mesh.rotation.z += this.angularVelocity.z * dt;
  }

  onSlice(gameContext) {
    this.sliced = true;
    gameContext.addScore(this.data.score);
    gameContext.addJuice(this.data.juiceAmount);
    gameContext.spawnJuiceParticles(this.mesh.position, this.data.juiceColor, Math.abs(this.data.juiceAmount));
  }
}

class Fruit extends ThrowableObject {}

class GoldenApple extends Fruit {
  onSlice(gameContext) {
    super.onSlice(gameContext);
    if (this.data.triggerFever) {
      gameContext.activateFever();
    }
  }
}

class TrashCan extends ThrowableObject {
  onSlice(gameContext) {
    super.onSlice(gameContext);
    gameContext.triggerPenaltyFlash();
  }
}

class EntityFactory {
  static createRandom(entityDataMap, position, velocity) {
    const items = Object.values(entityDataMap);
    const totalWeight = items.reduce((sum, item) => sum + item.spawnWeight, 0);
    let rand = Math.random() * totalWeight;
    let selected = items[0];

    for (const item of items) {
      if (rand < item.spawnWeight) {
        selected = item;
        break;
      }
      rand -= item.spawnWeight;
    }

    if (selected.id === 'goldenApple') return new GoldenApple(selected, position, velocity);
    if (selected.type === 'obstacle') return new TrashCan(selected, position, velocity);
    return new Fruit(selected, position, velocity);
  }
}

class JuiceParticle {
  constructor(startPos, color, getTargetPos, onAbsorb) {
    this.p0 = startPos.clone();
    this.p1 = startPos.clone().add(new THREE.Vector3(
      (Math.random() - 0.5) * 4,
      Math.random() * 3 + 1,
      (Math.random() - 0.5) * 2
    ));
    this.getTargetPos = getTargetPos;
    this.onAbsorb = onAbsorb;
    this.t = 0;
    this.duration = 0.55 + Math.random() * 0.25;
    this.done = false;

    const geom = new THREE.SphereGeometry(0.11, 8, 8);
    const mat = new THREE.MeshBasicMaterial({ color });
    this.mesh = new THREE.Mesh(geom, mat);
    this.mesh.position.copy(this.p0);
  }

  update(dt) {
    if (this.done) return;
    this.t += dt / this.duration;
    if (this.t >= 1) {
      this.t = 1;
      this.done = true;
      if (this.onAbsorb) this.onAbsorb();
    }
    const ease = this.t * this.t * this.t;
    const p2 = this.getTargetPos();
    const oneMinusT = 1 - ease;

    this.mesh.position.set(
      oneMinusT * oneMinusT * this.p0.x + 2 * oneMinusT * ease * this.p1.x + ease * ease * p2.x,
      oneMinusT * oneMinusT * this.p0.y + 2 * oneMinusT * ease * this.p1.y + ease * ease * p2.y,
      oneMinusT * oneMinusT * this.p0.z + 2 * oneMinusT * ease * this.p1.z + ease * ease * p2.z
    );
  }
}

window.ThrowableObject = ThrowableObject;
window.Fruit = Fruit;
window.GoldenApple = GoldenApple;
window.TrashCan = TrashCan;
window.EntityFactory = EntityFactory;
window.JuiceParticle = JuiceParticle;
