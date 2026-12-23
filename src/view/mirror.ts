import * as THREE from 'three';

/** What the water at height 0 reflects: the scene seen from below, drawn small. */
export class Mirror {
  readonly target = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 0 });
  readonly uniforms = { tMirror: { value: this.target.texture }, uMirrorAt: { value: new THREE.Matrix4() }, uMirror: { value: 0 } };
  private readonly camera = new THREE.PerspectiveCamera();
  private readonly plane = new THREE.Plane();
  private readonly clip = new THREE.Vector4();
  private readonly look = new THREE.Vector3();

  resize(w: number, h: number) {
    this.target.setSize(Math.max(2, Math.round(w / 2)), Math.max(2, Math.round(h / 2)));
  }

  render(renderer: THREE.WebGLRenderer, scene: THREE.Scene, eye: THREE.PerspectiveCamera, hide: THREE.Object3D[]) {
    const c = this.camera;
    eye.updateMatrixWorld();
    const { x, y, z } = eye.position;
    if (y < 0.05) {
      this.uniforms.uMirror.value = 0;
      return;
    }
    eye.getWorldDirection(this.look);
    c.position.set(x, -y, z);
    c.up.set(0, 1, 0).applyQuaternion(eye.quaternion);
    c.up.y *= -1;
    c.lookAt(x + this.look.x, -y - this.look.y, z + this.look.z);
    c.near = eye.near;
    c.far = eye.far;
    c.projectionMatrix.copy(eye.projectionMatrix);
    c.updateMatrixWorld();
    this.uniforms.uMirrorAt.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);

    // Cut away everything under the water with a slanted near plane (Lengyel 2005).
    const p = c.projectionMatrix.elements;
    this.plane.setComponents(0, 1, 0, 0.05).applyMatrix4(c.matrixWorldInverse);
    this.clip.set(this.plane.normal.x, this.plane.normal.y, this.plane.normal.z, this.plane.constant);
    const q = new THREE.Vector4((Math.sign(this.clip.x) + p[8]) / p[0], (Math.sign(this.clip.y) + p[9]) / p[5], -1, (1 + p[10]) / p[14]);
    this.clip.multiplyScalar(2 / this.clip.dot(q));
    p[2] = this.clip.x;
    p[6] = this.clip.y;
    p[10] = this.clip.z + 1;
    p[14] = this.clip.w;
    c.projectionMatrixInverse.copy(c.projectionMatrix).invert();

    const were = hide.map((o) => o.visible);
    for (const o of hide) o.visible = false;
    // The shadows of the last frame are good enough here.
    const auto = renderer.shadowMap.autoUpdate;
    renderer.shadowMap.autoUpdate = false;
    renderer.setRenderTarget(this.target);
    renderer.render(scene, c);
    renderer.setRenderTarget(null);
    renderer.shadowMap.autoUpdate = auto;
    hide.forEach((o, i) => (o.visible = were[i]));
    this.uniforms.uMirror.value = 1;
  }
}
