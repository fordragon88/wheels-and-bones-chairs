# Wheels & Bones: wheelchair pictures

Pictures and the viewer for the page [Wheelchairs in 3D](https://www.openassistivetech.org/wheelchairs-in-3d/). The page loads them from here ([preview](https://fordragon88.github.io/wheels-and-bones-chairs/)).

- `viewer.js` builds the page part inside `<div id="wcs"></div>`.
- `chair-NN-name/HEIGHT.pack` holds 36 WebP views of one wheelchair, taken around it in a full circle: first 36 lengths (uint32, little-endian), then the pictures. HEIGHT is the camera angle above the floor in degrees; below zero the camera looks from underneath.
- `chairs-thumbs.jpg` holds the small previews.

These are renders of our own models made for the free repair game Wheels & Bones; the models themselves are not here. Brand names belong to their owners.
