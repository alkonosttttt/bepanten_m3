var ScrollOut = function (options) {
    "use strict";

    // Set default options and callbacks
    options = options || {};
    const onChange = options.onChange || function () {};
    const onHidden = options.onHidden || function () {};
    const onShown = options.onShown || function () {};
    const cssProps = options.cssProps || false;

    // Utility function to apply CSS custom properties
    function applyCSSProps(element, props) {
        if (cssProps) {
            for (let key in props) {
                if (!key.startsWith("_")) {
                    element.style.setProperty(
                        "--" + key.replace(/([A-Z])/g, "-$1").toLowerCase(),
                        props[key]
                    );
                }
            }
        }
    }

    // Get target elements based on the targets option or default selector
    const targets = document.querySelectorAll(
        options.targets || "[data-scroll]"
    );

    // Initialize IntersectionObserver
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                const target = entry.target;
                const isVisible = entry.isIntersecting;

                // Update the data-scroll attribute based on visibility
                target.setAttribute("data-scroll", isVisible ? "in" : "out");

                // Trigger CSS property updates if enabled
                applyCSSProps(target, {
                    visible: isVisible,
                    intersectRatio: entry.intersectionRatio,
                    viewportX: entry.boundingClientRect.x / window.innerWidth,
                    viewportY: entry.boundingClientRect.y / window.innerHeight,
                });

                // Call the appropriate callbacks
                onChange(target, { visible: isVisible });
                if (isVisible) {
                    onShown(target);
                } else {
                    onHidden(target);
                }
            });
        },
        {
            root: options.scrollingElement || null, // Viewport or a custom scrolling element
            threshold: options.threshold || 0.1, // Threshold at which to trigger visibility changes
        }
    );

    // Observe each target element
    targets.forEach((target) => observer.observe(target));

    // Return an API for updating or disconnecting the observer
    return {
        update: function () {
            targets.forEach((target) => observer.observe(target));
        },
        teardown: function () {
            observer.disconnect();
        },
    };
};
