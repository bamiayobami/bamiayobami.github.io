

function collapseImgViews() {
   const views =  document.getElementsByClassName('views');
   for(let i=0; i < views.length; i++) {
        let view = views[i];
        view.style.display = 'none';
   }
}

function toggle(id) {
    const elm = document.getElementById(id);
    let view = elm.childNodes[4];
   
        view.style.display = 'block';
}

// add onclick events to all list items in the projects section
const lists = document.querySelectorAll("section#projects ul li");
for(let i=0; i < lists.length; i++) {
    let li = lists[i]
    li.addEventListener('click', function() {
        collapseImgViews();
        toggle(li.id);
    })
}