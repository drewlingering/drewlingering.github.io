const galleries = {
    designer: [
        "/assets/images/Designer (1).png",
        "/assets/images/Designer (2).png",
        "/assets/images/Designer (3).png",
        "/assets/images/Designer (4).png",
        "/assets/images/Designer (5).png",
        "/assets/images/Designer (6).png",
        "/assets/images/Designer (7).png",
        "/assets/images/Designer (8).png",
        "/assets/images/Designer (9).png",
        "/assets/images/Designer (10).png"
    ],
    pictureBoard: [
        "/assets/images/i_d_like_a_picture_board_wit.png",
        "/assets/images/i_d_like_a_picture_board_wit_1.png",
        "/assets/images/i_d_like_a_picture_board_wit_2.png",
        "/assets/images/i_d_like_a_picture_board_wit_3.png",
        "/assets/images/i_d_like_a_picture_board_wit_4.png",
        "/assets/images/i_d_like_a_picture_board_wit_5.png",
        "/assets/images/i_d_like_a_picture_board_wit_6.png"
    ]
};

let currentImages = [];
let currentSlide = 0;

function openSlideshow(galleryName) {
    currentImages = galleries[galleryName];

    if (!currentImages) {
        return;
    }

    currentSlide = 0;
    document.getElementById("slideshowModal").style.display = "block";
    showSlide();
}

function closeSlideshow() {
    document.getElementById("slideshowModal").style.display = "none";
}

function changeSlide(direction) {
    currentSlide = (currentSlide + direction + currentImages.length) % currentImages.length;
    showSlide();
}

function showSlide() {
    document.getElementById("slideImage").src = currentImages[currentSlide];
}
