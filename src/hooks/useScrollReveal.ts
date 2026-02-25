import { useEffect, useRef } from 'react';

export const useScrollReveal = () => {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        // Optional: Stop observing once visible to save performance
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            }
        );

        const observeElements = () => {
            const elements = ref.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
            elements?.forEach((el) => {
                // Only observe if not already visible
                if (!el.classList.contains('visible')) {
                    observer.observe(el);
                }
            });
        };

        // Initial observation
        observeElements();

        // Observe for DOM changes (dynamic content like API results)
        const mutationObserver = new MutationObserver(() => {
            observeElements();
        });

        if (ref.current) {
            mutationObserver.observe(ref.current, {
                childList: true,
                subtree: true
            });
        }

        return () => {
            observer.disconnect();
            mutationObserver.disconnect();
        };
    }, []);

    return ref;
};
