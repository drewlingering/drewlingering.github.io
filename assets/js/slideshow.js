const imageBaseUrl = new URL("../images/", document.currentScript.src);

const galleries = {
    designer: [
        "Designer (1).png",
        "Designer (2).png",
        "Designer (3).png",
        "Designer (4).png",
        "Designer (5).png",
        "Designer (6).png",
        "Designer (7).png",
        "Designer (8).png",
        "Designer (9).png",
        "Designer (10).png"
    ],
    pictureBoard: [
        "i_d_like_a_picture_board_wit.png",
        "i_d_like_a_picture_board_wit_1.png",
        "i_d_like_a_picture_board_wit_2.png",
        "i_d_like_a_picture_board_wit_3.png",
        "i_d_like_a_picture_board_wit_4.png",
        "i_d_like_a_picture_board_wit_5.png",
        "i_d_like_a_picture_board_wit_6.png"
        ],
    inductCassette: [
        "/induct+cassette/describing_a_road_transport.png",
        "/induct+cassette/describing_a_road_transport_1.png",
        "/induct+cassette/describing_a_road_transport_4.png",
        "/induct+cassette/describing_a_road_transport_5.png",
        "/induct+cassette/describing_a_road_transport_6.png",
        "/induct+cassette/describing_a_road_transport_7.png",
        "/induct+cassette/describing_a_road_transport_8.png",
        "/induct+cassette/please_stop_fucking_up_wot_i_1.png",
        "/induct+cassette/please_stop_fucking_up_wot_i_3.png"
        "/induct+cassette/please_stop_fucking_up_wot_i_5.png",
        "/induct+cassette/please_stop_fucking_up_wot_i_6.png",
        "/induct+cassette/please_stop_fucking_up_wot_i_7.png"
    ]
};

let currentImages = [];
let currentSlide = 0;

function openSlideshow(galleryName) {
    currentImages = galleries[galleryName];

    if (!currentImages || currentImages.length === 0) {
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
    if (currentImages.length === 0) {
        return;
    }

    currentSlide = (currentSlide + direction + currentImages.length) % currentImages.length;
    showSlide();
}

function showSlide() {
    document.getElementById("slideImage").src = new URL(currentImages[currentSlide], imageBaseUrl).href;
}
