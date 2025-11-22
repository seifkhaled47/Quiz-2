// Sidebar class to control the opening/closing animation of a left-side navigation menu
export default class Sidebar {
    constructor(nav, links, button, icon) {
        this.nav = nav;
        this.links = links;
        this.button = button;
        this.icon = icon;
        this.toggle = true;        // true = sidebar closed, false = sidebar open
        this.init();               // Set up event listener on creation
    }

    // Initialize the sidebar by attaching click event to the toggle button
    init() {
        this.button.addEventListener("click", () => this.handleToggle());
    }

    // Main toggle function — opens or closes the sidebar based on current state
    handleToggle() {
        if (this.toggle === true) { // Currently closed → open it
            // Move sidebar into view (from left: -242px to left: 0)
            this.nav.style.cssText = `
                left: 0px;
            `;
            // Animate each link sliding up into position
            for (let i = 0; i < this.links.length; i++) {
                this.links[i].style.cssText = `
                    bottom: 0px;
                `;
            }
            // Change hamburger icon to X (close icon)
            this.icon.classList.replace("fa-align-justify", "fa-x");
            this.toggle = false; // Now it's open
        } else { // Currently open → close it
            // Slide sidebar back out of view
            this.nav.style.cssText = `
                left: -310px;
            `;
            // Slide each link down and out of view
            for (let i = 0; i < this.links.length; i++) {
                this.links[i].style.cssText = `
                    bottom: -190px;
                    transition: 0.5s;
                `;
            }
            // Change X icon back to hamburger
            this.icon.classList.replace("fa-x", "fa-align-justify");
            this.toggle = true; // Now it's closed again
        }
    }
}