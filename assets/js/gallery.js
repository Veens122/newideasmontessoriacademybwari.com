 
        // Gallery Functionality
        const filterButtons = document.querySelectorAll('.filter-btn');
        const galleryItemsElements = document.querySelectorAll('.gallery-item');
        const modal = document.getElementById('imageModal');
        const modalImage = document.getElementById('modalImage');
        const modalVideo = document.getElementById('modalVideo');
        const modalTitle = document.getElementById('modalTitle');
        const modalDescription = document.getElementById('modalDescription');
        const closeModal = document.getElementById('closeModal');
        const prevModal = document.getElementById('prevModal');
        const nextModal = document.getElementById('nextModal');

        let currentIndex = 0;
        let filteredItems = [];

        // Filter gallery items
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // Add active class to clicked button
                button.classList.add('active');
                
                const filter = button.getAttribute('data-filter');
                
                galleryItemsElements.forEach(item => {
                    if (filter === 'all' || item.getAttribute('data-category') === filter) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });

        // Get filtered items for modal navigation
        function getFilteredItems() {
            const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');
            const items = document.querySelectorAll('.gallery-item');
            filteredItems = [];
            
            items.forEach((item, index) => {
                if (activeFilter === 'all' || item.getAttribute('data-category') === activeFilter) {
                    if (item.style.display !== 'none') {
                        filteredItems.push({
                            element: item,
                            index: index,
                            category: item.getAttribute('data-category'),
                            title: item.querySelector('h4') ? item.querySelector('h4').textContent : '',
                            description: item.querySelector('p') ? item.querySelector('p').textContent : '',
                            isVideo: item.querySelector('.video-thumbnail') !== null
                        });
                    }
                }
            });
        }

        // Open modal with clicked item
        galleryItemsElements.forEach((item, index) => {
            item.addEventListener('click', () => {
                getFilteredItems();
                
                // Find the clicked item in filtered items
                const clickedIndex = filteredItems.findIndex(filteredItem => 
                    filteredItem.element === item
                );
                
                currentIndex = clickedIndex;
                openModal(currentIndex);
            });
        });

        // Open modal function
       function openModal(index) {
    if (filteredItems.length === 0) return;

    const item = filteredItems[index];

    if (item.isVideo) {
        modalImage.style.display = 'none';
        modalVideo.style.display = 'block';

        modalVideo.src = item.element.dataset.video;
        modalVideo.play();
    } else {
        modalVideo.style.display = 'none';
        modalImage.style.display = 'block';

        modalImage.src = item.element.querySelector('img').src;
        modalVideo.pause();
    }

    modalTitle.textContent = item.title;
    modalDescription.textContent = item.description;
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}



        // Close modal
        closeModal.addEventListener('click', () => {
            modal.style.display = 'none';
            modalVideo.pause();
            document.body.style.overflow = 'auto';
        });

        // Close modal when clicking outside the image
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
                modalVideo.pause();
                document.body.style.overflow = 'auto';
            }
        });

        // Navigate to previous item
        prevModal.addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + filteredItems.length) % filteredItems.length;
            openModal(currentIndex);
        });

        // Navigate to next item
        nextModal.addEventListener('click', () => {
            currentIndex = (currentIndex + 1) % filteredItems.length;
            openModal(currentIndex);
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (modal.style.display === 'flex') {
                if (e.key === 'Escape') {
                    modal.style.display = 'none';
                    modalVideo.pause();
                    document.body.style.overflow = 'auto';
                } else if (e.key === 'ArrowLeft') {
                    currentIndex = (currentIndex - 1 + filteredItems.length) % filteredItems.length;
                    openModal(currentIndex);
                } else if (e.key === 'ArrowRight') {
                    currentIndex = (currentIndex + 1) % filteredItems.length;
                    openModal(currentIndex);
                }
            }
        });

        // Initialize gallery filter
        getFilteredItems();