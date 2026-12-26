class DiegeticSwordAndUI {
  constructor(scene, maxJuice) {
    this.scene = scene;
    this.maxJuice = maxJuice;
    this.currentJuice = 0;
    this.score = 0;

    this._initSword();
    this._initScoreboard();
  }

  _initSword() {
    this.swordGroup = new THREE.Group();

    const hilt = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.09, 0.65, 12),
      new THREE.MeshStandardMaterial({ color: 0x22223b, roughness: 0.6 })
    );
    hilt.position.y = -0.35;
    this.swordGroup.add(hilt);

    const guard = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 0.08, 0.2),
      new THREE.MeshStandardMaterial({ color: 0xd4a373, metalness: 0.8, roughness: 0.2 })
    );
    this.swordGroup.add(guard);

    this.bladeLength = 2.4;
    const bladeGeom = new THREE.BoxGeometry(0.16, this.bladeLength, 0.04);
    const bladeMat = new THREE.MeshStandardMaterial({
      color: 0xe0fbfc,
      transparent: true,
      opacity: 0.45,
      roughness: 0.1,
      metalness: 0.3
    });
    this.bladeMesh = new THREE.Mesh(bladeGeom, bladeMat);
    this.bladeMesh.position.y = this.bladeLength / 2;
    this.swordGroup.add(this.bladeMesh);

    const coreGeom = new THREE.BoxGeometry(0.1, this.bladeLength, 0.025);
    const coreMat = new THREE.MeshBasicMaterial({ color: 0xff4d6d });
    this.juiceCore = new THREE.Mesh(coreGeom, coreMat);
    this.juiceCore.scale.y = 0.001;
    this.juiceCore.position.y = 0.01;
    this.swordGroup.add(this.juiceCore);

    this.swordGroup.position.set(0, -1, 2);
    this.scene.add(this.swordGroup);
  }

  _initScoreboard() {
    this.canvas = document.createElement('canvas');
    this.canvas.width = 512;
    this.canvas.height = 192;
    this.ctx = this.canvas.getContext('2d');
    this.texture = new THREE.CanvasTexture(this.canvas);

    const boardMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(5.5, 2.0),
      new THREE.MeshBasicMaterial({ map: this.texture, transparent: true })
    );
    boardMesh.position.set(0, 3.8, -3.5);
    this.scene.add(boardMesh);
    this.updateUI(0, 0, false);
  }

  updateSwordPosition(worldPos, velocityVec) {
    this.swordGroup.position.copy(worldPos);
    if (velocityVec.lengthSq() > 0.01) {
      const angle = Math.atan2(velocityVec.y, velocityVec.x) - Math.PI / 2;
      this.swordGroup.rotation.z = angle;
    }
  }

  getTipWorldPosition() {
    const tip = new THREE.Vector3(0, this.bladeLength * 0.6, 0);
    return this.swordGroup.localToWorld(tip);
  }

  updateUI(score, juice, isFever) {
    this.score = score;
    this.currentJuice = Math.max(0, Math.min(this.maxJuice, juice));
    const ratio = this.currentJuice / this.maxJuice;

    this.juiceCore.scale.y = Math.max(0.001, ratio);
    this.juiceCore.position.y = (this.bladeLength * ratio) / 2;
    this.juiceCore.material.color.setHex(isFever ? 0xffd700 : 0xff4d6d);

    const ctx = this.ctx;
    ctx.clearRect(0, 0, 512, 192);
    ctx.fillStyle = isFever ? 'rgba(60, 40, 0, 0.75)' : 'rgba(20, 24, 38, 0.75)';
    ctx.beginPath();
    ctx.roundRect(16, 16, 480, 160, 24);
    ctx.fill();

    ctx.strokeStyle = isFever ? '#ffd700' : '#4cc9f0';
    ctx.lineWidth = 5;
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 48px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`SCORE: ${this.score}`, 256, 85);

    ctx.fillStyle = isFever ? '#ffd700' : '#ff758f';
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText(isFever ? 'FEVER TIME! (2X SCORE)' : `JUICE GAUGE: ${Math.round(ratio * 100)}%`, 256, 140);

    this.texture.needsUpdate = true;
  }
}
window.DiegeticSwordAndUI = DiegeticSwordAndUI;
