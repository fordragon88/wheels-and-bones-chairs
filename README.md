# Wheels & Bones: wheelchairs in 3D

35 wheelchairs, 30 of them from [Wheels & Bones](https://www.openassistivetech.org/wheels-and-bones/), a free repair game by GOAT (Grassroots Open Assistive Tech). They are shown on the page [Wheelchairs in 3D](https://www.openassistivetech.org/wheelchairs-in-3d/). The same viewer in a window of its own: https://fordragon88.github.io/wheels-and-bones-chairs/3d/

- `viewer.js` builds the page part inside `<div id="wcs"></div>`: a frame with the 3D viewer or, if the browser cannot show 3D, pictures.
- `3d/` is the 3D viewer, `3d/models/` holds one file per chair. `?embed=1` is the version for a frame on another page: there the mouse wheel scrolls the page until the chair is clicked.
- `fitting/` is the fitting room, a page for learning, not for ordering: it shows other backs, head supports and lateral supports on 21 of the chairs and says where each one fits. `fitting/models/` holds the JAY J3 and Comfort Relief backs, each in four widths, the lateral supports for the JAY J3, and the plates, mounts and adapters that hold these backs on four power wheelchairs, and the brackets that hold the Comfort Relief on the back tubes (canes) of thirteen of the others (on the RGK All Court and the three Golden Ally chairs no other back fits, by our estimate); the five folding power chairs have their own copies there, the other chairs come from `3d/models/`. `fitting/chairs.json` lists the chairs that are there.
- `chair-NN-name/HEIGHT.pack` holds 36 WebP pictures of one chair, taken around it in a full circle: first 36 lengths (uint32, little-endian), then the pictures. HEIGHT is the camera angle above the floor in degrees. `chairs-thumbs-35.jpg` holds the small previews (`chairs-thumbs.jpg` is the older sheet, kept for browsers that still remember the older viewer).

The models were made from photographs. Parts that no photo shows are our best guess, so please do not use them as a repair or parts reference. Brand names belong to their owners.
