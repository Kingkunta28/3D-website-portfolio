(function () {
  function init() {
    const canvas = document.querySelector("#hero-canvas");
    if (!canvas || !window.THREE) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0.15, 6.2);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance"
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));

    const object = new THREE.Group();
    scene.add(object);

    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.48, 2),
      new THREE.MeshPhysicalMaterial({
        color: 0xc7e6ff,
        metalness: 0.82,
        roughness: 0.18,
        clearcoat: 1,
        clearcoatRoughness: 0.12
      })
    );
    object.add(core);

    const halo = new THREE.Mesh(
      new THREE.TorusKnotGeometry(1.8, 0.012, 120, 8),
      new THREE.MeshBasicMaterial({ color: 0x8df4c5, transparent: true, opacity: 0.48 })
    );
    object.add(halo);

    const particleCount = window.innerWidth < 700 ? 320 : 680;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < positions.length; i += 3) {
      positions[i] = (Math.random() - 0.5) * 18;
      positions[i + 1] = (Math.random() - 0.5) * 10;
      positions[i + 2] = (Math.random() - 0.5) * 10 - 2;
    }
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({ color: 0xffffff, size: 0.012, opacity: 0.68, transparent: true })
    );
    scene.add(particles);

    const key = new THREE.PointLight(0x7dc7ff, 3.4, 13);
    key.position.set(3, 2, 4);
    scene.add(key);
    const warm = new THREE.PointLight(0xf4cf8d, 1.5, 10);
    warm.position.set(-3, -1, 3);
    scene.add(warm);
    scene.add(new THREE.AmbientLight(0xffffff, 0.55));

    const pointer = { x: 0, y: 0 };
    window.addEventListener("pointermove", (event) => {
      pointer.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (event.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });

    window.addEventListener("resize", () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
    });

    if (window.gsap && window.ScrollTrigger) {
      gsap.to(camera.position, {
        z: 4.25,
        y: -0.5,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 }
      });
      gsap.to(object.rotation, {
        y: 1.8,
        x: 0.8,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 }
      });
    }

    function render(time) {
      const t = time * 0.001;
      if (!reduced) {
        object.rotation.y += 0.0024;
        object.position.y = Math.sin(t * 0.8) * 0.11;
        halo.rotation.z -= 0.004;
        particles.rotation.y = pointer.x * 0.035;
        particles.rotation.x = pointer.y * 0.025;
      }
      key.position.x += (pointer.x * 3 - key.position.x) * 0.055;
      key.position.y += (-pointer.y * 2 - key.position.y) * 0.055;
      renderer.render(scene, camera);
      requestAnimationFrame(render);
    }

    requestAnimationFrame(render);
  }

  window.PortfolioThree = { init };
})();
