window.onload = async function () {
    const bubble = document.getElementById('bubble');
    const angleText = document.getElementById('angle');

    const maxDistance = 150;

    if (typeof DeviceOrientationEvent.requestPermission === "function") {
        try {
            const permission = await DeviceOrientationEvent.requestPermission();
            if (permission !== "granted") return;
        } catch (e) {
            return;
        }
    }

    function update(event) {
        let x = event.gamma || 0;
        let y = event.beta || 0;

        let angle = Math.sqrt(x * x + y * y);
        angle = Math.round(angle);

        angleText.innerText = angle + "°";

        const isLevel = angle < 3;

        document.body.style.background = isLevel ? "green" : "red";

        let deltaX = (x / 45) * maxDistance;
        let deltaY = (y / 45) * maxDistance;

        bubble.style.left = `calc(50% + ${deltaX}px)`;
        bubble.style.top = `calc(50% + ${deltaY}px)`;
    }

    window.addEventListener("deviceorientation", update);
};