function handleEnter() {
            qrText.addEventListener("keyup", (e) => {
                if (qrText.value.length > 0) {
                    if (e.key === "Enter") {
                        generateQR()
                        genQR.style.transform = "scale(1.05)";

                        setTimeout(() => {
                            genQR.style.transform = "scale(1)";
                        }, 100);
                    }
                } else {
                    qrText.classList.add("error");
                    //To remove this class after few seconds
                    setTimeout(() => {
                        qrText.classList.remove("error");
                    }, 1000);
                }

            })
        }