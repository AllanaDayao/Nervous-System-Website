import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// THE NAVIGATION BAR
function openTab(tabName, elmnt)
{
    var i, tabs, navButtons, selectedTab;

    tabs = document.getElementsByClassName("tab");
    navButtons = document.getElementsByClassName("navButton");
    

    //hide everything by default when tab isnt selected
    for( let i = 0; i < tabs.length; i++)
    {
        tabs[i].style.display = "none";
    }

    // displays the selected tab
    selectedTab = document.getElementById(tabName);
    if(selectedTab)
    {
        selectedTab.style.display = "block";

        if(tabName === "CNS")
        {
            generateCNS();
           

        }

        if(tabName === "PNS")
        {
            generatePNS();
        }
    }

    // removes active state from all buttons/tabs
    for(i = 0; i < navButtons.length; i++)
    {
        navButtons[i].classList.remove("active");
    }

    // Add 'active' class to the clicked button
    elmnt.classList.add("active");
    
}
window.openTab = openTab; // makes the function openTab() accessible globally
window.onload = function()
{
    document.getElementById("defaultOpen").click(); // automatically opens the home page
    console.log('page loaded');

}


// THE SLIDESHOW ON HOME TAB
var myIndex = 0;
slideShow();
function slideShow() 
{  
  
  var image = document.getElementsByClassName("slides");

  for (var i = 0; i < image.length; i++) 
  {
    image[i].style.display = "none";
  }

  myIndex++;

  if (myIndex > image.length) 
    {
        myIndex = 1
    }
  image[myIndex-1].style.display = "block";

  setTimeout(slideShow, 3000); // calls slideShow() after 3 secs
}



//--------------------------------------------------- CNS TAB


// setting up scene
function generateCNS()
{
    // setting up scene components
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth /window.innerHeight, 0.1, 1000);
    const container = document.getElementById("CNSscene");
    const renderer = new THREE.WebGLRenderer();
    const light = new THREE.DirectionalLight(0xffffff,1);
    const pointLight = new THREE.PointLight(0xffffff, 1);
    const pointLight2 = new THREE.PointLight(0xffffff, 1);
    const loader = new GLTFLoader();

    
    //  renderer
    renderer.setSize( window.innerWidth, window.innerHeight);
    document.getElementById("CNSscene").appendChild( renderer.domElement ); // adding renderer to scene in the CNS tabe
    renderer.setSize(container.clientWidth, container.clientHeight);
    
   
    //  lighting
    light.position.set(10,2000,10);
    pointLight.position.set(0,10000,0);
    pointLight2.position.set(2,-100,-2);


    //  camera
    camera.position.set(0,60,-160);
    camera.lookAt(0,100,0);

    // adding  to scene
    scene.background = new THREE.Color(0xdddddd);

    scene.add(light);
    scene.add(pointLight);
    scene.add(camera);

    // loading in the model
    loader.load
    (
        // URL file path
        '/CNS/scene.gltf',
        // function called whne the URL is loaded
        function( gltf)
        {
            console.log('Brain Loaded');

            // setting the position of the brain
            const brain = gltf.scene; // references the gltf.scene file
            brain.position.set(2,0,-4,);
            brain.scale.set(100,100,100);

            scene.add(brain);
            renderer.render(scene, camera);
        },
        // called when loading has errors
        function ( error ) {
    
            console.log( 'An error happened', error);
    
        }
    );

        // renders in a loop so that you can actually see stuff throughtout time
        renderer.setAnimationLoop(() => 
        {renderer.render(scene, camera);});

        // Add OrbitControls for better navigation
        const controls = new OrbitControls(camera, renderer.domElement);
        controls.update();
    

}

function generatePNS()
{
    //  initializing scene components (same thing as CNS)

    const scene = new THREE.Scene();
    const loader = new GLTFLoader();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth /window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer(); 
    const container = document.getElementById("PNSscene");
    const light = new THREE.DirectionalLight(0xffffff,1);
    const pointLight = new THREE.PointLight(0xffffff, 1);

    //  lighting
    light.position.set(10,2000,10);
    pointLight.position.set(0,10000,0);

    //  camera
    camera.position.set(0,60,-200);
    camera.lookAt(0,15,0);

    //  renderer
    renderer.setSize( window.innerWidth, window.innerHeight);
    document.getElementById("PNSscene").appendChild( renderer.domElement ); // adding renderer to scene in  PNS 
    renderer.setSize(container.clientWidth, container.clientHeight);
    

    // adding  to scene
    scene.background = new THREE.Color(0xdddddd);

    scene.add(light);
    scene.add(pointLight);
    scene.add(camera);


     // loading in the model
     loader.load
     (
         // URL file path
         '/Nerves/scene.gltf',
         // function called whne the URL is loaded
         function( gltf)
         {
             console.log('Nerves Loaded');
 
             // setting the position of the brain
             const pns = gltf.scene; // references the gltf.scene file
             pns.position.set(2,0,-4,);
             pns.scale.set(100,100,100);
 
             scene.add(pns);
             renderer.render(scene, camera);
         },
         // called when loading has errors
         function ( error ) {
     
             console.log( 'An error happened', error);
     
         }


        );


        // renders in a loop so that you can actually see stuff throughtout time
        renderer.setAnimationLoop(() => 
            {renderer.render(scene, camera);});
    
        // Add OrbitControls for better navigation
        const controls = new OrbitControls(camera, renderer.domElement);
        controls.update();
}


// -------------------------------------------- DROPDOWN METHODS (never used)

function toggleDropDown(id)
{
  var content = document.getElementById(id);
  if(content.style.display === "none")
  {
    content.style.display = "block"; // displays the dropdown
  }
  else
  {
    content.style.display = "none"; // hides the dropdown
  }
   
}


