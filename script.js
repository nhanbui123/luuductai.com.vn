/*==================================================
                LDT WINDOWS - script.js
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*==================================================
                    ELEMENTS
    ==================================================*/
    const header = document.querySelector(".header");
    const mobileButton = document.querySelector(".mobile-button");
    const navigation = document.querySelector(".navigation");
    const dropdownItems = document.querySelectorAll(".has-dropdown");
    const videoModal = document.querySelector(".video-modal");
    const videoFrame = document.querySelector(".video-modal iframe");
    const openVideoButtons = document.querySelectorAll(".btn-outline");
    const closeVideo = document.querySelector(".video-modal__close");
    const backdrop = document.querySelector(".video-modal__backdrop");

    /*==================================================
                    STICKY HEADER
    ==================================================*/
    function handleHeader() {
        if (header) {
            if (window.scrollY > 40) {
                header.classList.add("scrolled");
            } else {
                header.classList.remove("scrolled");
            }
        }
    }
    handleHeader();
    window.addEventListener("scroll", handleHeader);

    /*==================================================
               MOBILE MENU
    ==================================================*/
    if (mobileButton && navigation) {
        mobileButton.addEventListener("click", (e) => {
            e.stopPropagation();
            navigation.classList.toggle("active");
            document.body.classList.toggle("menu-open");

            if (navigation.classList.contains("active")) {
                mobileButton.innerHTML = '<i class="ri-close-line"></i>';
            } else {
                mobileButton.innerHTML = '<i class="ri-menu-3-line"></i>';
            }
        });
    }

    /*==================================================
               MOBILE DROPDOWN
    ==================================================*/
    dropdownItems.forEach(item => {
        const link = item.querySelector(".dropdown-toggle") || item.querySelector(".navigation-link");
        if (link) {
            link.addEventListener("click", (e) => {
                if (window.innerWidth <= 991) {
                    e.preventDefault();
                    item.classList.toggle("active");
                }
            });
        }
    });

    /*==================================================
            ĐÓNG MENU KHI CLICK VÀO LINK
    ==================================================*/
    document.querySelectorAll(".navigation-link").forEach(link => {
        link.addEventListener("click", () => {
            if (window.innerWidth <= 991 && navigation && mobileButton) {
                if (link.parentElement.classList.contains("has-dropdown")) return;

                navigation.classList.remove("active");
                document.body.classList.remove("menu-open");
                mobileButton.innerHTML = '<i class="ri-menu-3-line"></i>';
            }
        });
    });

    /*==================================================
                VIDEO MODAL
    ==================================================*/
    function openVideo(e) {
        e.preventDefault();
        if (videoModal && videoFrame) {
            videoModal.classList.add("active");
            document.body.classList.add("modal-open");
            videoFrame.src = videoFrame.dataset.src || "";
        }
    }

    function closeModal() {
        if (videoModal && videoFrame) {
            videoModal.classList.remove("active");
            document.body.classList.remove("modal-open");
            videoFrame.src = "";
        }
    }

    openVideoButtons.forEach(btn => {
        btn.addEventListener("click", openVideo);
    });

    closeVideo?.addEventListener("click", closeModal);
    backdrop?.addEventListener("click", closeModal);

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeModal();
    });

    /*==================================================
                SMOOTH SCROLL
    ==================================================*/
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", (e) => {
            const target = document.querySelector(anchor.getAttribute("href"));
            if (!target) return;
            e.preventDefault();

            const headerOffset = header ? header.offsetHeight : 0;
            window.scrollTo({
                top: target.offsetTop - headerOffset,
                behavior: "smooth"
            });
        });
    });

    /*==================================================
                HERO ANIMATION
    ==================================================*/
    const hero = document.querySelector(".hero-content");
    if (hero) {
        hero.animate([
            { opacity: 0, transform: "translateY(40px)" },
            { opacity: 1, transform: "translateY(0)" }
        ], {
            duration: 900,
            easing: "ease-out",
            fill: "forwards"
        });
    }

    /*==================================================
                STATS ANIMATION
    ==================================================*/
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.animate([
                    { opacity: 0, transform: "translateY(40px)" },
                    { opacity: 1, transform: "translateY(0)" }
                ], {
                    duration: 700,
                    easing: "ease-out",
                    fill: "forwards"
                });
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll(".stat").forEach(item => {
        observer.observe(item);
    });

    /*==================================================
            SHOWCASE TABS INDEPENDENT LOGIC
    ==================================================*/
    const showcaseSections = document.querySelectorAll(".pro-showcase");
    showcaseSections.forEach(section => {
        const tabs = section.querySelectorAll(".ps-tab");
        const cards = section.querySelectorAll(".ps-card");

        tabs.forEach(tab => {
            tab.addEventListener("click", () => {
                tabs.forEach(t => t.classList.remove("active"));
                tab.classList.add("active");

                const filter = tab.getAttribute("data-filter");

                cards.forEach(card => {
                    const category = card.getAttribute("data-category");

                    if (filter === "all" || category === filter) {
                        card.style.display = "flex";
                        card.animate([
                            { opacity: 0, transform: "scale(0.96)" },
                            { opacity: 1, transform: "scale(1)" }
                        ], { duration: 250, easing: "ease-out" });
                    } else {
                        card.style.display = "none";
                    }
                });
            });
        });
    });

    /*==================================================
                BACK TO TOP LOGIC
    ==================================================*/
    const backToTopBtn = document.getElementById("backToTop");
    if (backToTopBtn) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add("show");
            } else {
                backToTopBtn.classList.remove("show");
            }
        });

        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }
});

/*==================================================
   THREE.JS 3D MOODBOARD ENGINE
==================================================*/
(function () {
    const stage = document.getElementById('projectsStage');
    const closeBtn = document.getElementById('projectsCloseBtn');
    const caption = document.getElementById('projectsCaption');
    const capTitle = document.getElementById('capTitle');
    const capMeta = document.getElementById('capMeta');
    const sectionContainer = document.querySelector('.projects-3d-section');

    if (!stage) return;

    const scene = new THREE.Scene();
    let sectionWidth = stage.clientWidth || window.innerWidth;
    let sectionHeight = stage.clientHeight || 760;

    const camera = new THREE.PerspectiveCamera(43, sectionWidth / sectionHeight, 0.1, 100);
    const HOME_POS = new THREE.Vector3(0, 0, 9.8);
    camera.position.copy(HOME_POS);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(sectionWidth, sectionHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    stage.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 1.1)); 
    const keyLight = new THREE.DirectionalLight(0xffffff, 0.6);
    keyLight.position.set(5, 8, 10);
    scene.add(keyLight);

    const group = new THREE.Group();
    group.position.y = -0.55; 
    scene.add(group);

    const projectsList = [
        { title: "Biệt Thự An Phú", meta: "TP. Thủ Đức • Cửa Mở Trượt HEFINE", img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop", featured: true },
        { title: "Villa Riverside", meta: "Đồng Nai • Cửa Xếp Trượt HEFINE", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop", featured: false },
        { title: "Resort Hoàng Gia", meta: "Vũng Tàu • Vách Kính Khổ Lớn", img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop", featured: false },
        { title: "Biệt Thự Kim Cương", meta: "Quận 2, TP.HCM • Hệ Trượt Panorama", img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop", featured: false },
        { title: "Villa Garden", meta: "Long An • Cửa Trượt Siêu Bền", img: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=800&auto=format&fit=crop", featured: false },
        { title: "Penthouse Cao Cấp", meta: "TP.HCM • Kính Cường Lực HEFINE", img: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=800&auto=format&fit=crop", featured: true },
        { title: "Biệt Thự Tân Cổ Điển", meta: "Cần Thơ • Cửa Nhôm Cầu Cách Nhiệt", img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=800&auto=format&fit=crop", featured: false },
        { title: "Nhà Phố Liền Kề", meta: "Hà Nội • Hệ Cửa Mở Hất", img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=800&auto=format&fit=crop", featured: false },
        { title: "Nhà Phố Hiện Đại", meta: "Bình Dương • Cửa Mở Quay & Vách Kính", img: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=800&auto=format&fit=crop", featured: false },
        { title: "Villa Lake Side", meta: "Đà Lạt • Cửa Cầu Cách Nhiệt", img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop", featured: false },
        { title: "Shophouse Mặt Tiền", meta: "Đà Nẵng • Cửa Xếp Trượt Mặt Tiền", img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=800&auto=format&fit=crop", featured: false },
        { title: "Sunset Beach Resort", meta: "Phú Quốc • Vách Kính Chống Bão", img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800&auto=format&fit=crop", featured: false },
        { title: "Sky Villa Vinhomes", meta: "TP.HCM • Hệ Trượt Cao Cấp", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop", featured: false },
        { title: "Boutique Hotel & Spa", meta: "Hội An • Cửa Mở Quay & Cửa Trượt", img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop", featured: false },
        { title: "Villa Hillside", meta: "Sapa • Cửa Cách Nhiệt Cao Cấp", img: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=800&auto=format&fit=crop", featured: false },
        { title: "Penthouse Thảo Điền", meta: "Quận 2, TP.HCM • Panorama HEFINE", img: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=800&auto=format&fit=crop", featured: false }
    ];

    function createGlowCardTexture(imageObj, titleText, metaText) {
        const c = document.createElement('canvas');
        c.width = 1024;
        c.height = 1280;
        const ctx = c.getContext('2d');

        function roundRect(x, y, w, h, r) {
            ctx.beginPath();
            ctx.moveTo(x + r, y);
            ctx.lineTo(x + w - r, y);
            ctx.quadraticCurveTo(x + w, y, x + w, y + r);
            ctx.lineTo(x + w, y + h - r);
            ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
            ctx.lineTo(x + r, y + h);
            ctx.quadraticCurveTo(x, y + h, x, y + h - r);
            ctx.lineTo(x, y + r);
            ctx.quadraticCurveTo(x, y, x + r, y);
            ctx.closePath();
        }

        ctx.fillStyle = '#02091a';
        ctx.fillRect(0, 0, 1024, 1280);

        if (imageObj && imageObj.complete && imageObj.naturalWidth > 0) {
            ctx.save();
            roundRect(32, 32, 960, 1216, 32);
            ctx.clip();
            ctx.drawImage(imageObj, 32, 32, 960, 1216);
            ctx.restore();
        }

        const grad = ctx.createLinearGradient(0, 600, 0, 1248);
        grad.addColorStop(0, 'rgba(2, 9, 26, 0)');
        grad.addColorStop(0.5, 'rgba(2, 9, 26, 0.88)');
        grad.addColorStop(1, 'rgba(2, 9, 26, 0.98)');
        ctx.fillStyle = grad;
        roundRect(32, 32, 960, 1216, 32);
        ctx.fill();

        ctx.save();
        ctx.shadowColor = 'rgba(255, 180, 0, 0.4)';
        ctx.shadowBlur = 20;

        const borderGrad = ctx.createLinearGradient(0, 0, 1024, 1280);
        borderGrad.addColorStop(0, '#ffffff');
        borderGrad.addColorStop(0.5, '#ffb400');
        borderGrad.addColorStop(1, '#ffffff');

        ctx.strokeStyle = borderGrad;
        ctx.lineWidth = 12;
        roundRect(24, 24, 976, 1232, 40);
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = 'rgba(6, 54, 125, 0.95)';
        roundRect(64, 64, 360, 72, 36);
        ctx.fill();
        ctx.strokeStyle = '#ffb400';
        ctx.lineWidth = 3;
        roundRect(64, 64, 360, 72, 36);
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.fillStyle = '#ffffff';
        ctx.font = '900 26px "Be Vietnam Pro", sans-serif';
        ctx.fillText('HEFINE WINDOWS', 244, 110);

        ctx.textAlign = 'left';
        let safeTitle = String(titleText || '');
        if (safeTitle.length > 20) safeTitle = safeTitle.substring(0, 20) + '…';

        ctx.font = '900 50px "Be Vietnam Pro", sans-serif';
        
        ctx.strokeStyle = 'rgba(2, 9, 26, 0.95)';
        ctx.lineWidth = 8;
        ctx.strokeText(safeTitle.toUpperCase(), 68, 1110);

        ctx.fillStyle = '#ffffff';
        ctx.fillText(safeTitle.toUpperCase(), 68, 1110);

        ctx.font = '700 32px "Be Vietnam Pro", sans-serif';
        let safeMeta = String(metaText || '');
        if (safeMeta.length > 38) safeMeta = safeMeta.substring(0, 38) + '…';

        ctx.strokeStyle = 'rgba(2, 9, 26, 0.95)';
        ctx.lineWidth = 6;
        ctx.strokeText(safeMeta, 68, 1170);

        ctx.fillStyle = '#ffb400';
        ctx.fillText(safeMeta, 68, 1170);

        const tex = new THREE.CanvasTexture(c);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 16);
        tex.needsUpdate = true;
        return tex;
    }

    const SPHERE_RADIUS = 2.6;
    const meshes = [];
    const N = projectsList.length;
    const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

    projectsList.forEach((t, i) => {
        const yFrac = 1 - (i / (N - 1)) * 2;
        const ringRadius = Math.sqrt(Math.max(0, 1 - yFrac * yFrac));
        const theta = GOLDEN_ANGLE * i;

        const sx = Math.cos(theta) * ringRadius;
        const sy = yFrac * 0.82; 
        const sz = Math.sin(theta) * ringRadius;

        const mat = new THREE.MeshStandardMaterial({
            roughness: 0.2,
            metalness: 0.05,
            transparent: true,
            side: THREE.DoubleSide
        });

        const img = new Image();
        img.crossOrigin = 'Anonymous';
        img.src = t.img;
        img.onload = () => {
            mat.map = createGlowCardTexture(img, t.title, t.meta);
            mat.needsUpdate = true;
        };

        const geo = new THREE.PlaneGeometry(1.25, 1.6);
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(sx * SPHERE_RADIUS, sy * SPHERE_RADIUS, sz * SPHERE_RADIUS);

        const baseScale = t.featured ? 1.25 : 1.0;
        mesh.scale.setScalar(baseScale);

        mesh.userData = {
            dirX: sx, dirY: sy, dirZ: sz,
            pulseSpeed: 0.5 + Math.random() * 0.4,
            pulseOffset: Math.random() * Math.PI * 2,
            pulseAmp: 0.03,
            targetOpacity: 1,
            title: t.title,
            meta: t.meta,
            baseScale: baseScale
        };

        group.add(mesh);
        meshes.push(mesh);
    });

    // 5. Hover & Touch Stage
    if (stage && sectionContainer) {
        stage.addEventListener('mouseenter', () => {
            sectionContainer.classList.add('is-stage-hovered');
        });

        stage.addEventListener('mouseleave', () => {
            sectionContainer.classList.remove('is-stage-hovered');
        });

        stage.addEventListener('touchstart', () => {
            sectionContainer.classList.add('is-stage-hovered');
        }, { passive: true });
    }

    let autoAngle = 0;
    let dragYawOffset = 0, dragPitchOffset = 0;
    let hoverTiltX = 0, hoverTiltY = 0;
    let curRotX = 0, curRotY = 0;
    const autoSpeed = 0.08;
    let spinPaused = false;
    const PITCH_LIMIT = 1.2;

    let isDragging = false;
    let dragMoved = false;
    let dragStartX = 0, dragStartY = 0;
    let dragYawStart = 0, dragPitchStart = 0;

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(-999, -999);
    let hovered = null;
    let focused = null;

    stage.addEventListener('pointerdown', (e) => {
        if (focused) return;
        isDragging = true;
        dragMoved = false;
        stage.classList.add('dragging');
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        dragYawStart = dragYawOffset;
        dragPitchStart = dragPitchOffset;
    });

    window.addEventListener('pointermove', (e) => {
        const rect = renderer.domElement.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
            pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        }

        if (!isDragging) {
            if (!focused) {
                const nx = (e.clientX / window.innerWidth) * 2 - 1;
                const ny = (e.clientY / window.innerHeight) * 2 - 1;
                hoverTiltY = nx * 0.18;
                hoverTiltX = -ny * 0.18;
            }
            return;
        }

        const dx = e.clientX - dragStartX;
        const dy = e.clientY - dragStartY;
        if (Math.abs(dx) > 4 || Math.abs(dy) > 4) dragMoved = true;

        dragYawOffset = dragYawStart + (dx / window.innerWidth) * 3.6;
        dragPitchOffset = Math.max(-PITCH_LIMIT, Math.min(PITCH_LIMIT, dragPitchStart - (dy / window.innerHeight) * 3.6));
    });

    window.addEventListener('pointerup', (e) => {
        if (!isDragging) return;
        isDragging = false;
        stage.classList.remove('dragging');
        if (!dragMoved) handleGlobalClick(e);
    });

    stage.addEventListener('wheel', (e) => {
        if (focused) return;
        dragPitchOffset = Math.max(-PITCH_LIMIT, Math.min(PITCH_LIMIT, dragPitchOffset - (e.deltaY / window.innerHeight) * 1.2));
    }, { passive: true });

    // 7. Click Phóng To & Bấm Bất Kỳ Đâu Để Thoát (FIX HOÀN HẢO KHÔNG DÍNH ITEM MỚI)
    let justFocused = false;
    let justUnfocused = false;

    function handleGlobalClick(e) {
        if (justUnfocused) return; // Nếu vừa thoát thì bỏ qua lượt click này

        if (focused) {
            if (!justFocused) unfocus();
            return;
        }

        const rect = renderer.domElement.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;

        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(meshes, false);

        if (hits.length) {
            focusOn(hits[0].object);
        }
    }

    function focusOn(mesh) {
        if (!mesh || justUnfocused) return;
        focused = mesh;
        justFocused = true;
        spinPaused = true;
        document.body.classList.add('project-focused');
        closeBtn.classList.add('show');
        capTitle.textContent = mesh.userData.title;
        capMeta.textContent = mesh.userData.meta;
        caption.classList.add('show');
        meshes.forEach(m => { m.userData.targetOpacity = (m === mesh) ? 1 : 0; });

        setTimeout(() => {
            justFocused = false;
        }, 150);
    }

    function unfocus() {
        if (!focused) return;
        focused = null;
        justFocused = false;
        justUnfocused = true; // Khóa chống dính item trong 0.3s
        spinPaused = false;
        document.body.classList.remove('project-focused');
        closeBtn.classList.remove('show');
        caption.classList.remove('show');
        meshes.forEach(m => { m.userData.targetOpacity = 1; });

        setTimeout(() => {
            justUnfocused = false;
        }, 300);
    }

    window.addEventListener('pointerdown', (e) => {
        if (focused && !justFocused) {
            unfocus();
        }
    }, true);

    closeBtn.addEventListener('click', unfocus);
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') unfocus();
    });

    const clock = new THREE.Clock();
    const tmpWorldPos = new THREE.Vector3();
    const camTarget = new THREE.Vector3();
    const lookTarget = new THREE.Vector3();

    function animate() {
        requestAnimationFrame(animate);
        const dt = Math.min(clock.getDelta(), 0.05);
        const elapsed = clock.getElapsedTime();

        if (!spinPaused) {
            autoAngle += autoSpeed * dt;
        }

        const targetRotY = autoAngle + dragYawOffset + hoverTiltY;
        const targetRotX = Math.max(-PITCH_LIMIT, Math.min(PITCH_LIMIT, dragPitchOffset + hoverTiltX));
        
        const lerpFactor = 1 - Math.pow(0.001, dt);
        curRotX += (targetRotX - curRotX) * lerpFactor;
        curRotY += (targetRotY - curRotY) * lerpFactor * (focused ? 0.5 : 1.0);
        group.rotation.x = curRotX;
        group.rotation.y = curRotY;

        meshes.forEach(mesh => {
            const d = mesh.userData;
            if (mesh !== focused) {
                const pulse = SPHERE_RADIUS + Math.sin(elapsed * d.pulseSpeed + d.pulseOffset) * d.pulseAmp;
                mesh.position.set(d.dirX * pulse, d.dirY * pulse, d.dirZ * pulse);
            }
        });

        group.updateMatrixWorld(true);

        if (focused) {
            focused.getWorldPosition(tmpWorldPos);
            camTarget.set(tmpWorldPos.x * 0.12, tmpWorldPos.y * 0.12 - 0.2, tmpWorldPos.z + 3.0);
            lookTarget.copy(tmpWorldPos);
        } else {
            camTarget.set(0, 0, HOME_POS.z);
            lookTarget.set(0, -0.55, 0);
        }

        camera.position.lerp(camTarget, lerpFactor * (focused ? 0.8 : 1.0));
        camera.lookAt(lookTarget);

        meshes.forEach(mesh => {
            mesh.lookAt(camera.position);
            mesh.material.opacity += (mesh.userData.targetOpacity - mesh.material.opacity) * lerpFactor * 1.5;
            mesh.visible = mesh.material.opacity > 0.01;
        });

        if (!focused) {
            raycaster.setFromCamera(pointer, camera);
            const hits = raycaster.intersectObjects(meshes, false);
            hovered = hits.length ? hits[0].object : null;

            stage.classList.toggle('hoverable', !!hovered);

            meshes.forEach(mesh => {
                const base = mesh.userData.baseScale;
                const targetScale = (mesh === hovered) ? base * 1.35 : base;
                const currentScale = mesh.scale.x;
                const nextScale = currentScale + (targetScale - currentScale) * lerpFactor;
                mesh.scale.setScalar(nextScale);
            });
        }

        renderer.render(scene, camera);
    }
    animate();

    window.addEventListener('resize', () => {
        sectionWidth = stage.clientWidth || window.innerWidth;
        sectionHeight = stage.clientHeight || 760;
        camera.aspect = sectionWidth / sectionHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(sectionWidth, sectionHeight, false);
    });
})();