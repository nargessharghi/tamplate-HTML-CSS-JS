/* hamburger menu */
const mobileMenuToggle= document.querySelector('.mobile-menu-toggle')
const mobileNav= document.querySelector('.mobile-nav')


mobileMenuToggle.addEventListener('click',()=>{

    mobileMenuToggle.classList.toggle('active')
    mobileNav.classList.toggle('active')

})
/* close mobile menu when clicking on list*/

document.querySelectorAll('.mobile-nav a').forEach((link)=>{

    link.addEventListener('click',()=>{
        mobileMenuToggle.classList.remove('active')
        mobileNav.classList.remove('active')
    })
})
 
/* close mobile menu outside menu toggle and mobile nav */

document.addEventListener('click',(e)=>{

    if(!mobileMenuToggle.contains(e.target) && !mobileNav.contains(e.target))
    {
        mobileMenuToggle.classList.remove('active')
        mobileNav.classList.remove('active')

    }
})
/* header scrolled*/

window.addEventListener('scroll',()=>{
    const header= document.querySelector('header')
    const scrollP=window.pageYOffset
  

    if(scrollP>50){
        header.classList.add('scrolled')
    }
    else{
        header.classList.remove('scrolled')

    }
})


/* smooths scrolled link*/
const nodeList=document.querySelectorAll('a[href^="#"]')
console.log(nodeList)
document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

    anchor.addEventListener('click',function(e){
        e.preventDefault()
        const targetId=this.getAttribute('href')
        if(targetId==='#') return 
     
        const target=document.querySelector(targetId)
        if(target)
        {
            target.scrollIntoView({
                behaivior:'smooth',
                block:'start'
            })
        }

       
    })
})
/* active menu item highlight*/
function updateActiveMenuItem(){
    const sections= document.querySelectorAll('section[id]')
    const navLinks=document.querySelectorAll('.mobile-nav a, .nav-links a')
    let currentSection=""
    let scrollPos=window.pageYOffset+100
    sections.forEach(section=>{
        const sectionTop=section.offsetTop
        const sectionHeight=section.offsetHeight
        if(scrollPos>=sectionTop && scrollPos<sectionTop+sectionHeight)
            {
                currentSection=section.getAttribute('id')
            }

    })
    navLinks.forEach(link=>{
        link.classList.remove('active')
        if(link.getAttribute('href')===`#${currentSection}`)
        {
            link.classList.add('active')
        }
    })
}
window.addEventListener('scroll',updateActiveMenuItem)
window.addEventListener('load',updateActiveMenuItem)

/* paralax shapes */

window.addEventListener('scroll',()=>{

    const shapes= document.querySelectorAll('.shape')
    const scrolled= window.pageYOffset
    shapes.forEach((shape,index)=>{
        const speed=(index+1)*0.3
        shape.style.transform=`translateY(${scrolled*speed})`
        })
})

/* neural lines */

const neuralLines=document.querySelectorAll('.neural-line')

setInterval(() => {
 neuralLines.forEach((line,index)=>{

    setTimeout(()=>{
        line.style.opacity='1'
        line.style.transform='scaleX(10)'
        setTimeout(()=>{
            line.style.opacity='0.2'
            line.style.transform='scaleX(0.5)'

        },200)


    },index*300)
    
 })
  
},2000);

/* particle generation */

function createQuantumParticle(){
    const particle=document.createElement('div')
    particle.style.position='fixed';
    particle.style.top='100vh';
    particle.style.left= Math.random()*100+'%';
    particle.style.width=Math.random()*4+1+'px';
    particle.style.height=particle.style.width
    particle.style.background=['#00ffffff', '#ff0080ff', '#8000ffff'][Math.floor(Math.random()*3)];
    particle.style.borderRadius = '50%';
    particle.style.zIndex='-1';
    document.body.appendChild(particle)

    let duration= (Math.random()*3000)+2000;
    let drift=(Math.random()-0.5)*200;
    particle.animate([
        {
            transform:'translateY(0) translateX(0)',
            opacity:0
        },
        {
            transform:`translateY(-100vh) translateX(${drift}px)`,
            opacity:1
        }
    ],{
        duration:duration,
        easing:'ease-out',
        
    })
    .onfinish=()=>particle.remove()

    
    
}

setInterval(createQuantumParticle,1500)

/* inter section observer */

const observerOptions=
{
    threshold:0.1,
    rootMargin:'0px 0px -50px 0px',   
}

const observer=new IntersectionObserver(entries=>{
    entries.forEach((entry)=>{
        if(entry.isIntersecting)
        {
            entry.target.style.opacity='1';
            entry.target.style.transform='translateY(0)';
        }

    });

},observerOptions);

document.querySelectorAll('.timeline-content, .hexagon').forEach((el)=>{
    el.style.opacity='0';
    el.style.transform = 'translateY(50px)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(el)
});
/* submit button effect */

document.querySelector('.submit-btn').addEventListener('click',function (e){
  
    e.preventDefault()
    this.innerHTML='transmitting....';
    this.style.background= 'linear-gradient(45deg, #0000ff, #00ffff )';

    setTimeout(()=>{
        this.innerHTML='TRANSMITION COMPITED';
        this.style.background='linear-gradient(45deg, #00ff00, #00ffff)';
        setTimeout(()=>{
            this.innerHTML='TRANSMIT TO MATRIX'
            this.style.background='linear-gradient(45deg , #00ffff , #ff0000)';
        },2000)
    },1500)

})