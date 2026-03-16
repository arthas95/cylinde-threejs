// Création d'une SCÈNE 3D
// La scène est l'espace dans lequel tous les objets 3D vont exister.
// On peut voir ça comme un "plateau de cinéma".
const scene = new THREE.Scene();


// Création du RENDERER
// Le renderer est l'outil qui va transformer la scène 3D en pixels visibles sur l'écran.
// THREE.WebGLRenderer utilise WebGL (accélération GPU) pour afficher la 3D dans le navigateur.
const renderer = new THREE.WebGLRenderer();


// Création de la CAMÉRA
// La caméra représente le point de vue de l'utilisateur (comme un oeil ou une caméra de film).
const camera = new THREE.PerspectiveCamera(

    75, 
    
    // 75 = champ de vision (Field Of View)
    // exprimé en degrés.
    // 75° correspond à une vision humaine assez naturelle.
    // plus la valeur est grande → vision large (effet grand angle)
    // plus la valeur est petite → zoom
    
    window.innerWidth / window.innerHeight,
    
    // Aspect ratio (ratio largeur / hauteur)
    // Cela empêche l'image d'être déformée.
    // Exemple :
    // écran 1920x1080 → ratio = 1.77
    
    0.1,
    
    // distance minimale visible par la caméra
    // tout ce qui est plus proche que 0.1 unité disparaît
    
    1000
    
    // distance maximale visible
    // tout ce qui est plus loin que 1000 unités n'est plus rendu
);



// Création de la GÉOMÉTRIE du cylindre
// La géométrie correspond à la FORME de l'objet (sans couleur)
const geometry = new THREE.CylinderGeometry(

    5,  
    
    // rayon du haut du cylindre
    // ici 5 unités
    
    5,
    
    // rayon du bas du cylindre
    // ici aussi 5 → donc cylindre droit
    // si on mettait 2 par exemple → ça ferait un cône
    
    20,
    
    // hauteur du cylindre
    // 20 unités
    
    32
    
    // nombre de segments autour du cylindre
    // plus la valeur est grande → plus le cylindre est lisse
    // plus elle est petite → cylindre polygonal
    
);



// Création du MATÉRIAU
// Le matériau définit l'apparence de l'objet
const material = new THREE.MeshBasicMaterial({

    color: 0xffff00,

    // couleur en format HEX
    // 0xffff00 = jaune
    // format = 0xRRGGBB
    
    wireframe: true

    // wireframe = afficher uniquement les arêtes du modèle
    // on voit donc la structure polygonale
    // utile pour comprendre la géométrie

});



// Création de l'objet 3D final
// On combine la géométrie (forme) et le matériau (apparence)
const cylinder = new THREE.Mesh(geometry, material);



// Ajout du cylindre dans la scène
// Si on ne fait pas ça → l'objet n'existe pas dans la scène
scene.add(cylinder);



// Position de la caméra sur l'axe Z
camera.position.z = 30;


// Explication des axes en 3D
// X = gauche / droite
// Y = haut / bas
// Z = profondeur (avant / arrière)


// On recule la caméra à 30 unités
// sinon la caméra serait au centre du cylindre



// Définition de la taille du rendu
renderer.setSize(

    window.innerWidth,
    
    // largeur = largeur de la fenêtre
    
    window.innerHeight
    
    // hauteur = hauteur de la fenêtre

);



// Ajout du canvas WebGL dans la page HTML
// renderer.domElement = élément <canvas>
document.body.appendChild(renderer.domElement);




// Fonction d'animation
function animate() {

    // Rotation du cylindre autour de l'axe X
    cylinder.rotation.x += 0.01;

    // rotation de 0.01 radians par frame
    // radians = unité utilisée pour les rotations
    // 0.01 = rotation très légère


    // Rotation autour de l'axe Y
    cylinder.rotation.y += 0.01;


    // On affiche la scène avec la caméra
    renderer.render(scene, camera);


    // demande au navigateur d'exécuter animate
    // au prochain rafraîchissement d'écran (~60 FPS)
    requestAnimationFrame(animate);

}



// Lancement de l'animation
animate();