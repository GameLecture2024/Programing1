class MeshSlicer {
  static sliceMesh(mesh, planePoint, planeNormal) {
    const geom = mesh.geometry.clone();
    geom.applyMatrix4(mesh.matrixWorld);
    const pos = geom.attributes.position;
    if (!pos) return null;

    const nonIndexed = geom.index ? geom.toNonIndexed() : geom;
    const pAttr = nonIndexed.attributes.position;
    const nAttr = nonIndexed.attributes.normal;

    const posA = [], normA = [];
    const posB = [], normB = [];
    const capVerts = [];

    const v = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
    const n = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
    const d = [0, 0, 0];

    for (let i = 0; i < pAttr.count; i += 3) {
      for (let j = 0; j < 3; j++) {
        v[j].fromBufferAttribute(pAttr, i + j);
        if (nAttr) n[j].fromBufferAttribute(nAttr, i + j);
        d[j] = planeNormal.dot(v[j].clone().sub(planePoint));
      }

      const above = [d[0] >= 0, d[1] >= 0, d[2] >= 0];
      const countAbove = above.filter(Boolean).length;

      if (countAbove === 3) {
        this._pushTri(posA, normA, v[0], v[1], v[2], n[0], n[1], n[2]);
      } else if (countAbove === 0) {
        this._pushTri(posB, normB, v[0], v[1], v[2], n[0], n[1], n[2]);
      } else {
        const loneIdx = countAbove === 1 ? above.indexOf(true) : above.indexOf(false);
        const i0 = loneIdx;
        const i1 = (loneIdx + 1) % 3;
        const i2 = (loneIdx + 2) % 3;

        const t1 = d[i0] / (d[i0] - d[i1]);
        const t2 = d[i0] / (d[i0] - d[i2]);

        const m1 = v[i0].clone().lerp(v[i1], t1);
        const m2 = v[i0].clone().lerp(v[i2], t2);
        const nm1 = n[i0].clone().lerp(n[i1], t1).normalize();
        const nm2 = n[i0].clone().lerp(n[i2], t2).normalize();

        capVerts.push(m1.clone(), m2.clone());

        if (countAbove === 1) {
          this._pushTri(posA, normA, v[i0], m1, m2, n[i0], nm1, nm2);
          this._pushTri(posB, normB, m1, v[i1], v[i2], nm1, n[i1], n[i2]);
          this._pushTri(posB, normB, m1, v[i2], m2, nm1, n[i2], nm2);
        } else {
          this._pushTri(posB, normB, v[i0], m1, m2, n[i0], nm1, nm2);
          this._pushTri(posA, normA, m1, v[i1], v[i2], nm1, n[i1], n[i2]);
          this._pushTri(posA, normA, m1, v[i2], m2, nm1, n[i2], nm2);
        }
      }
    }

    if (posA.length === 0 || posB.length === 0) return null;

    const capA = this._buildCap(capVerts, planeNormal, true);
    const capB = this._buildCap(capVerts, planeNormal, false);

    return {
      halfA: this._createHalfObject(posA, normA, capA, mesh.material, mesh.userData.innerColor),
      halfB: this._createHalfObject(posB, normB, capB, mesh.material, mesh.userData.innerColor)
    };
  }

  static _pushTri(pArr, nArr, v0, v1, v2, n0, n1, n2) {
    pArr.push(v0.x, v0.y, v0.z, v1.x, v1.y, v1.z, v2.x, v2.y, v2.z);
    nArr.push(n0.x, n0.y, n0.z, n1.x, n1.y, n1.z, n2.x, n2.y, n2.z);
  }

  static _buildCap(capVerts, normal, flip) {
    if (capVerts.length < 3) return null;
    const center = new THREE.Vector3();
    capVerts.forEach(p => center.add(p));
    center.divideScalar(capVerts.length);

    const capNormal = flip ? normal.clone().negate() : normal.clone();
    const pos = [], norm = [];

    for (let i = 0; i < capVerts.length; i += 2) {
      const p1 = capVerts[i];
      const p2 = capVerts[i + 1];
      if (!p1 || !p2) continue;

      const cross = new THREE.Vector3().subVectors(p1, center).cross(new THREE.Vector3().subVectors(p2, center));
      if (cross.dot(capNormal) >= 0) {
        this._pushTri(pos, norm, center, p1, p2, capNormal, capNormal, capNormal);
      } else {
        this._pushTri(pos, norm, center, p2, p1, capNormal, capNormal, capNormal);
      }
    }
    return { pos, norm };
  }

  static _createHalfObject(pos, norm, cap, outerMat, innerColor) {
    const group = new THREE.Group();

    const outerGeom = new THREE.BufferGeometry();
    outerGeom.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    outerGeom.setAttribute('normal', new THREE.Float32BufferAttribute(norm, 3));
    const outerMesh = new THREE.Mesh(outerGeom, outerMat.clone());
    group.add(outerMesh);

    if (cap && cap.pos.length > 0) {
      const capGeom = new THREE.BufferGeometry();
      capGeom.setAttribute('position', new THREE.Float32BufferAttribute(cap.pos, 3));
      capGeom.setAttribute('normal', new THREE.Float32BufferAttribute(cap.norm, 3));
      const capMat = new THREE.MeshStandardMaterial({ color: innerColor || 0xffffff, roughness: 0.4 });
      group.add(new THREE.Mesh(capGeom, capMat));
    }

    return group;
  }
}
window.MeshSlicer = MeshSlicer;
