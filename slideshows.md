---
layout: default
title: "Image Gallery"
---

# Image Gallery

<div class="gallery-item">
    <img src="./assets/images/Designer (1).png"
         alt="Gallery Cover"
         onclick="openSlideshow('designer')">
</div>

<div class="gallery-item">
    <img src="./assets/images/i_d_like_a_picture_board_wit.png"
         alt="Gallery Cover"
         onclick="openSlideshow('pictureBoard')">
</div>

<div class="gallery-item">
    <img src="./assets/images/induct+cassette/describing_a_road_transport.png"
         alt="Gallery Cover"
         onclick="openSlideshow('inductCassette')">
</div>

<div id="slideshowModal" style="display:none;">
    <span onclick="closeSlideshow()">&times;</span>

    <img id="slideImage" alt="Slideshow image">

    <button onclick="changeSlide(-1)">Previous</button>
    <button onclick="changeSlide(1)">Next</button>
</div>

<script src="./assets/js/slideshow.js"></script>
