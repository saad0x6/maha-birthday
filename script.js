/* ========================================
   100 REASONS WHY I LOVE YOU
======================================== */

const reasonsContainer = document.getElementById("reasonsContainer");
const reasonCount = document.getElementById("reasonCount");


/* ========================================
   100 REASONS
======================================== */

const reasons = [
    "Aap ki Sunehri Zulfein",
    "Aap ki Chamakti Ankhen",
    "Aap ki Ghani Eyebrows",
    "Aap ki Naak or us k Holes (hehehehe)",
    "Aap ki Pyari si Khil Khilati Hansi",
    "Aap ki Chin",
    "Aap k Kaan",
    "Aap k Hath",
    "Aap k Rasgullay jaisay Gulabi Gaal",
    "Aap ka Mukammal Wujood",

    "Aap bina koshish kiye bhi mujhey hasa deti hain",
    "Aap ny Meri Zindagi ka Har Pal Haseen bana diya hai",
    "Aap Meri Zindagi ka sab se Haseen Hissa hain",
    "Aap mujhey Samajhti hain",
    "Aap meri Care karti hain",
    "Aap ki wajah se mein hamesha Khush rehta hoon",
    "Aap hi ki wajah se mein behter insaan banne ki koshish karta hoon",
    "Aap ki baaten mujhey pagalon ki tarah hasati hain",
    "Aap mein mujhey apna ghar dikhta hai",
    "Aap ki maddhim si awaaz mujhey sukoon deti hai",

    "Aap ka sirf Saad kehna hi mujhey is qadar special feel karwata hai",
    "Aap ki existence mujhwy wajah deti hai k mein roz aap se pyar karon",
    "Aap ka meri baaton per hasna",
    "Aap ka mujhey snaps bhejna",
    "Aap ka cute cute sa muh banana",
    "Aap ka mujhey zaban chirhana",
    "Aap ka apny baalon per hath phairna",
    "Aap ka ANGOO MANGOO kehna",
    "Aap ka naraz hona",
    "Aap ki voices hayeeeeee",

    "Aap ka mery sath natural rehna",
    "Aap ka mujhey tang karna",
    "Aap ka mujhey Bandar kehna",
    "Aap ka mujhey Jawn kehna",
    "Aap ka mujhey Apna kehna",
    "Aap ka Duddu pina",
    "Aap ka mujhey Kiss karna",
    "Aap ka mujhey pyar karny ka tareeqa",
    "Aap ka mujhey apny baary mein sab batana",
    "Aap ka mujh per trust karna",

    "Aap ka mujhey ankhen dikhana",
    "Aap ka mujh per hukum chalana",
    "Aap ka Mera rehna",
    "Aap ka Aye Bary kehna",
    "Aap ka Ahannnnn kehna",
    "Aap ka meri tareef karna",
    "Aap ka mery liye paragraphs likhna",
    "Aap ka mujhey per yaqeen rakhna",
    "Aap ka mery liye Apny Pyar ka Apni Mohabbat ka Apny Ishq ka Iqrar karna",
    "Aap ka yeh samajhna k mein aap ko samajhta hoon",

    "Aap ka meri heart beat taiz karna",
    "Aap ka har baat mujhey sab se pehly batana",
    "Aap ka mujhey medicine k liye kehna",
    "Aap ka mujhey Mirha k Papa kehna",
    "Aap ka mujhey Salar k papa kehna",
    "Aap ka mujhey Apna Shohar kehna",
    "Aap ka mujhey Miss karna",
    "Aap ka meri baaten maana",
    "Aap ka mujhey dili sukoon dena",
    "Aap ka mujhey aap kehna",

    "Aap ka mujhey duaon mein maangna",
    "Aap ka mujhey apni takleefein batana",
    "Aap ka mujhey first time apny periods k baary mein batana",
    "Aap ka mujhey apni first priority banana",
    "Aap ka mery liye Gol Gol ghoomna",
    "Aap ka mery liye Bun banana",
    "Aap ka chup rehna",
    "Aap ka patar patar bolna",
    "Aap ki apni baaten mujh se over share karna",
    "Aap ka mery paragarhs parhna jo k koi ahmiyat nhi rakhty",

    "Aap ka mery normal days ko special banana",
    "Aap ka mujhey qubool karna",
    "Aap ka khushi se lab raiz hona",
    "Aapa ka mery khwabon mein ana",
    "Aap ka mery liye intezar karna",
    "Aap ka ulti seedhi harkaten karna",
    "Aap ka mujhey Daddy kehna",
    "Aap ka mujhey nakhry dikhana",
    "Aap ka call per rona",
    "Aap ka mery sath twinning karna",

    "Aap ka mujhey apni zindagi mein shamil karna",
    "Aap ka mujhey roz subah aap k liye uthny ki umeed dena",
    "Aap ka Salam karna",
    "Aap ka Good Morning kehna",
    "Aap ka Good Night kehna",
    "Aap ka Bye Bye kehna",
    "Aap ka mujh se permission lena (jo k nhi lena chahiye)",
    "Aap ka meri zindagi ko khushgawar banana",
    "Aap ka har lafz kehna jo mery liye ho",
    "Aap ka mery liye sirf aik dot bhi likhna",

    "Aap ka mujhey meri life ki Best Memories dena",
    "Aap ka mujhey taarna",
    "Aap ka meri type ka hona yani Perfect hona",
    "Meri Hum Safar hona",
    "Meri situations ko samajhna",
    "Aap ka meri Maham hona",
    "Aap ka mujhey chunna jab k aap k paas bohot se options thy lekin aap ny mujhey chuna",
    "Aap ka num num num kehna",
    "Aap ka mujhey apni kahaniyan sunana",
    "Aap ka mery Maham Maham waly pahse mein mera sath dena mujhey ayqeen dilna k aap nhi jayengi kabhi bhi nhi jayengi mujhey chor kar, us waqt mery sath rehna jab mujhey sab se zada aap ki zaroorat hoti huhhh yeh 100 reason tuh kuch bhi nhi hain Meri Jawn lekin mein or likhny se qaasir hoon I'm Sorry and and and I LOVE YOU",

];


/* ========================================
   TOTAL REASONS
======================================== */

const totalReasons = reasons.length;


/* ========================================
   UPDATE COUNTER MAX
======================================== */

const counterLabel = document.querySelector(".reason-counter small");

if (counterLabel) {
    counterLabel.textContent = `/ ${totalReasons} Reasons`;
}


/* ========================================
   GENERATE REASON CARDS
======================================== */

if (reasonsContainer) {

    reasons.forEach((reason, index) => {

        const card = document.createElement("div");

        card.classList.add("reason-card");

        card.innerHTML = `
            <div class="reason-number">
                REASON #${String(index + 1).padStart(3, "0")}
            </div>

            <p>
                ${reason}
            </p>
        `;

        reasonsContainer.appendChild(card);

    });

}


/* ========================================
   REASON COUNTER ANIMATION
======================================== */

let counterStarted = false;


function animateCounter() {

    if (counterStarted || !reasonCount) {
        return;
    }

    counterStarted = true;

    let currentCount = 0;

    const duration = 3000;

    const startTime = performance.now();


    function updateCounter(currentTime) {

        const elapsed = currentTime - startTime;

        const progress = Math.min(
            elapsed / duration,
            1
        );

        currentCount = Math.floor(
            progress * totalReasons
        );

        reasonCount.textContent = currentCount;


        if (progress < 1) {

            requestAnimationFrame(
                updateCounter
            );

        } else {

            reasonCount.textContent =
                totalReasons;

        }

    }


    requestAnimationFrame(
        updateCounter
    );

}


/* ========================================
   COUNTER OBSERVER
======================================== */

if (reasonCount) {

    const counterObserver =
        new IntersectionObserver(

            function(entries) {

                entries.forEach(
                    function(entry) {

                        if (
                            entry.isIntersecting
                        ) {

                            animateCounter();

                            counterObserver.unobserve(
                                entry.target
                            );

                        }

                    }
                );

            },

            {
                threshold: 0.4
            }

        );


    counterObserver.observe(
        reasonCount
    );

}


/* ========================================
   GENERAL SCROLL REVEAL
======================================== */

const revealElements =
    document.querySelectorAll(".reveal");


if (revealElements.length > 0) {

    const revealObserver =
        new IntersectionObserver(

            function(entries) {

                entries.forEach(
                    function(entry) {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target.classList.add(
                                "active"
                            );

                            revealObserver.unobserve(
                                entry.target
                            );

                        }

                    }
                );

            },

            {
                threshold: 0.15
            }

        );


    revealElements.forEach(
        function(element) {

            revealObserver.observe(
                element
            );

        }
    );

}


/* ========================================
   REASON CARD REVEAL
======================================== */

const reasonCards =
    document.querySelectorAll(".reason-card");


if (reasonCards.length > 0) {

    const reasonObserver =
        new IntersectionObserver(

            function(entries) {

                entries.forEach(
                    function(entry) {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target.style.opacity =
                                "1";

                            entry.target.style.transform =
                                "translateY(0)";

                            reasonObserver.unobserve(
                                entry.target
                            );

                        }

                    }
                );

            },

            {
                threshold: 0.05
            }

        );


    reasonCards.forEach(
        function(card) {

            card.style.opacity = "0";

            card.style.transform =
                "translateY(30px)";

            card.style.transition =
                "opacity 0.6s ease, transform 0.6s ease";

            reasonObserver.observe(
                card
            );

        }
    );

}


/* ========================================
   NAVBAR ACTIVE LINK
======================================== */

const sections =
    document.querySelectorAll("section");

const navLinks =
    document.querySelectorAll(".nav-links a");


if (sections.length > 0 && navLinks.length > 0) {

    window.addEventListener(
        "scroll",

        function() {

            let currentSection = "";


            sections.forEach(
                function(section) {

                    const sectionTop =
                        section.offsetTop - 150;


                    if (
                        window.scrollY >=
                        sectionTop
                    ) {

                        currentSection =
                            section.getAttribute(
                                "id"
                            );

                    }

                }
            );


            navLinks.forEach(
                function(link) {

                    link.classList.remove(
                        "active"
                    );


                    if (
                        link.getAttribute("href") ===
                        `#${currentSection}`
                    ) {

                        link.classList.add(
                            "active"
                        );

                    }

                }
            );

        }
    );

}