// Selections Demo
const selectionDemo = d3.select('.selection-demo')
    .append('svg')
    .attr('width', '100%')
    .attr('height', '100%');

// Add multiple shapes to demonstrate selection
const shapes = [
    { type: 'circle', x: 50, y: 100, size: 30, color: '#ff79c6' },  // vibrant blue
    { type: 'rect', x: 120, y: 70, size: 60, color: '#50fa7b' },   // vibrant coral
    { type: 'circle', x: 220, y: 100, size: 40, color: '#f1fa8c' } // vibrant teal
];

shapes.forEach(shape => {
    if (shape.type === 'circle') {
        selectionDemo.append('circle')
            .attr('cx', shape.x)
            .attr('cy', shape.y)
            .attr('r', shape.size / 2)
            .style('fill', shape.color)
            .style('opacity', 0.7);
    } else {
        selectionDemo.append('rect')
            .attr('x', shape.x - shape.size / 2)
            .attr('y', shape.y - shape.size / 2)
            .attr('width', shape.size)
            .attr('height', shape.size)
            .style('fill', shape.color)
            .style('opacity', 0.7);
    }
});

// Data Binding Demo
const data = [10, 20, 30, 40, 50];
const dataBindingDemo = d3.select('.data-binding-demo')
    .append('svg')
    .attr('width', '100%')
    .attr('height', '100%');

const barWidth = 40;
const barPadding = 20;
const maxHeight = 150;

// Create bars with data binding
dataBindingDemo.selectAll('rect')
    .data(data)
    .enter()
    .append('rect')
    .attr('x', (d, i) => i * (barWidth + barPadding) + 50)
    .attr('y', d => maxHeight - d * 2)
    .attr('width', barWidth)
    .attr('height', d => d * 2)
    .attr('fill', '#8be9fd')
    .style('fill', '#8be9fd')  // Adding style fill as well
    .attr('class', 'bar');

// Add labels
dataBindingDemo.selectAll('text')
    .data(data)
    .enter()
    .append('text')
    .text(d => d)
    .attr('x', (d, i) => i * (barWidth + barPadding) + 50 + barWidth / 2)
    .attr('y', d => maxHeight - d * 2 - 5)
    .attr('text-anchor', 'middle')
    .attr('fill', '#666');

// Scales Demo
const scaleDemo = d3.select('.scales-demo')
    .append('svg')
    .attr('width', '100%')
    .attr('height', '100%');

const margin = { top: 20, right: 20, bottom: 30, left: 40 };
const width = 500 - margin.left - margin.right;
const height = 150 - margin.top - margin.bottom;

const g = scaleDemo.append('g')
    .attr('transform', `translate(${margin.left},${margin.top})`);

// Create scales
const xScale = d3.scaleLinear()
    .domain([0, 100])
    .range([0, width]);

const yScale = d3.scaleLinear()
    .domain([0, 100])
    .range([height, 0]);

// Create random data points
const scatterData = Array.from({ length: 10 }, () => ({
    x: Math.random() * 100,
    y: Math.random() * 100
}));

// Add points using scales
g.selectAll('circle')
    .data(scatterData)
    .enter()
    .append('circle')
    .attr('cx', d => xScale(d.x))
    .attr('cy', d => yScale(d.y))
    .attr('r', 5)
    .style('fill', (d, i) => i % 3 === 0 ? '#4A90E2' : i % 3 === 1 ? '#FF6B6B' : '#2ECCC9');

// Add axes
g.append('g')
    .attr('transform', `translate(0,${height})`)
    .call(d3.axisBottom(xScale));

g.append('g')
    .call(d3.axisLeft(yScale));

// Shapes Demo
const shapesDemo = d3.select('.shapes-demo')
    .append('svg')
    .attr('width', '100%')
    .attr('height', '100%');

// Create data for a line chart
const lineData = Array.from({ length: 10 }, (_, i) => ({
    x: i,
    y: Math.sin(i * 0.5) * 50 + 100
}));

// Create line generator
const lineGenerator = d3.line()
    .x((d, i) => d.x * 50 + 50)
    .y(d => d.y)
    .curve(d3.curveCardinal);

// Add line
shapesDemo.append('path')
    .datum(lineData)
    .attr('d', lineGenerator)
    .attr('class', 'line')
    .style('stroke', '#4A90E2')
    .style('stroke-width', 3)
    .style('fill', 'none');

// Add points
shapesDemo.selectAll('circle')
    .data(lineData)
    .enter()
    .append('circle')
    .attr('cx', d => d.x * 50 + 50)
    .attr('cy', d => d.y)
    .attr('r', 4)
    .attr('class', 'circle')
    .style('fill', (d, i) => i % 3 === 0 ? '#4A90E2' : i % 3 === 1 ? '#FF6B6B' : '#2ECCC9')
    .style('opacity', 0.7);

// Transitions Demo
const transitionsDemo = d3.select('.transitions-demo')
    .append('svg')
    .attr('width', '100%')
    .attr('height', '100%');

const circle = transitionsDemo.append('circle')
    .attr('cx', 50)
    .attr('cy', 100)
    .attr('r', 20)
    .style('fill', '#ff79c6');

// Transition example
function animateCircle() {
    circle.transition()
        .duration(1000)
        .attr('cx', 400)
        .attr('r', 40)
          .style('fill', '#ff79c6')
        .transition()
        .duration(1000)
        .attr('cx', 50)
        .attr('r', 20)
        .style('fill', '#50fa7b');
}

setInterval(animateCircle, 2500);

// Axes Demo
const axesDemo = d3.select('.axes-demo')
    .append('svg')
    .attr('width', '100%')
    .attr('height', '100%');

const axesMargin = { top: 20, right: 20, bottom: 30, left: 40 };
const axesWidth = 500 - axesMargin.left - axesMargin.right;
const axesHeight = 150 - axesMargin.top - axesMargin.bottom;

const axesG = axesDemo.append('g')
    .attr('transform', `translate(${axesMargin.left},${axesMargin.top})`);

const axesXScale = d3.scaleLinear()
    .domain([0, 100])
    .range([0, axesWidth]);

const axesYScale = d3.scaleLinear()
    .domain([0, 100])
    .range([axesHeight, 0]);

// Add grid lines
axesG.append('g')
    .attr('class', 'grid')
    .attr('transform', `translate(0,${axesHeight})`)
    .call(d3.axisBottom(axesXScale)
        .tickSize(-axesHeight)
        .tickFormat('')
    );

axesG.append('g')
    .attr('class', 'grid')
    .call(d3.axisLeft(axesYScale)
        .tickSize(-axesWidth)
        .tickFormat('')
    );

// Add axes
axesG.append('g')
    .attr('transform', `translate(0,${axesHeight})`)
    .call(d3.axisBottom(axesXScale));

axesG.append('g')
    .call(d3.axisLeft(axesYScale));

// Events Demo
const eventsDemo = d3.select('.events-demo')
    .append('svg')
    .attr('width', '100%')
    .attr('height', '100%');

// Add background grid for better drag visualization
const gridSize = 20;
const gridWidth = 500;
const gridHeight = 200;

for (let x = 0; x < gridWidth; x += gridSize) {
    for (let y = 0; y < gridHeight; y += gridSize) {
        eventsDemo.append('rect')
            .attr('x', x)
            .attr('y', y)
            .attr('width', gridSize)
            .attr('height', gridSize)
            .attr('fill', 'none')
            .attr('stroke', '#f0f0f0')
            .attr('stroke-width', 1);
    }
}

// Add click counter text
const clickCounterText = eventsDemo.append('text')
    .attr('x', 20)
    .attr('y', 30)
    .style('font-size', '14px')
    .style('fill', '#666')
    .text('Click count: 0');

// Add interactive elements
const eventCircles = [
    { 
        cx: 100, cy: 100, r: 30, 
          color: '#4A90E2', 
        label: 'Drag & Click me!',
        clicks: 0 
    },
    { 
        cx: 200, cy: 100, r: 20, 
          color: '#FF6B6B', 
        label: 'Me too!',
        clicks: 0 
    },
    { 
        cx: 300, cy: 100, r: 25, 
          color: '#2ECCC9', 
        label: 'And me!',
        clicks: 0 
    }
];

// Create drag behavior
const drag = d3.drag()
    .on('start', dragStarted)
    .on('drag', dragging)
    .on('end', dragEnded);

// Create groups for circles and labels
const circleGroups = eventsDemo.selectAll('g')
    .data(eventCircles)
    .enter()
    .append('g')
    .attr('transform', d => `translate(${d.cx},${d.cy})`)
    .call(drag);

// Add circles with click handling
circleGroups.append('circle')
    .attr('r', d => d.r)
    .style('fill', d => d.color)
    .style('cursor', 'pointer')
    .style('filter', 'drop-shadow(2px 2px 3px rgba(0,0,0,0.2))')
    .on('click', function(event, d) {
        // Prevent drag from triggering click
        if (event.defaultPrevented) return;
        
        // Update click count
        d.clicks++;
        
        // Calculate total clicks
        const totalClicks = eventCircles.reduce((sum, circle) => sum + circle.clicks, 0);
        clickCounterText.text(`Total clicks: ${totalClicks}`);
        
        // Visual feedback
        const circle = d3.select(this);
        
        // Create ripple effect
        const ripple = d3.select(this.parentNode)
            .append('circle')
            .attr('r', d.r)
            .style('fill', 'none')
            .style('stroke', d.color)
            .style('stroke-width', 2)
            .style('opacity', 1);
            
        // Animate ripple
        ripple.transition()
            .duration(800)
            .attr('r', d.r * 2)
            .style('opacity', 0)
            .remove();
            
        // Pulse the circle
        circle.transition()
            .duration(200)
            .attr('r', d.r * 1.2)
            .transition()
            .duration(200)
            .attr('r', d.r);
            
        // Update individual click count in label
        d3.select(this.parentNode)
            .select('.click-count')
            .text(`Clicks: ${d.clicks}`);
    });

// Add main labels
circleGroups.append('text')
    .text(d => d.label)
    .attr('text-anchor', 'middle')
    .attr('dy', d => d.r + 20)
    .style('font-size', '12px')
    .style('fill', '#666')
    .style('pointer-events', 'none');

// Add click count labels
circleGroups.append('text')
    .attr('class', 'click-count')
    .text('Clicks: 0')
    .attr('text-anchor', 'middle')
    .attr('dy', d => d.r + 40)
    .style('font-size', '12px')
    .style('fill', '#888')
    .style('pointer-events', 'none');

// Drag functions
function dragStarted(event, d) {
    d3.select(this).raise();
    d3.select(this).select('circle')
        .transition()
        .duration(100)
        .style('fill', d3.rgb(d.color).brighter(0.3))
        .attr('r', d => d.r * 1.1);
}

function dragging(event, d) {
    // Update the group position
    d3.select(this)
        .attr('transform', `translate(${event.x},${event.y})`);
    
    // Update the data
    d.cx = event.x;
    d.cy = event.y;
}

function dragEnded(event, d) {
    d3.select(this).select('circle')
        .transition()
        .duration(300)
        .style('fill', d.color)
        .attr('r', d.r);
}

// Add some CSS for the axes grid
const style = document.createElement('style');
style.textContent = `
    .grid line {
        stroke: #e0e0e0;
        stroke-opacity: 0.7;
        shape-rendering: crispEdges;
    }
    .grid path {
        stroke-width: 0;
    }
`;
document.head.appendChild(style);

// Custom floating animation using requestAnimationFrame
const sectionTitles = document.querySelectorAll('section h2');
let animationFrameId;
let startTime;

function floatingAnimation(currentTime) {
    if (!startTime) startTime = currentTime;
    const elapsed = currentTime - startTime;

    // Apply floating effect to each title
    sectionTitles.forEach((title, index) => {
        // Create a slight phase difference for each title
        const phase = index * (Math.PI / 4);
        // Calculate vertical position using sine wave
        const yOffset = Math.sin((elapsed / 1000) + phase) * 5;
        
        // Apply transform
        title.style.transform = `translateY(${yOffset}px)`;
    });

    // Continue animation loop
    animationFrameId = requestAnimationFrame(floatingAnimation);
}

// Start the animation
animationFrameId = requestAnimationFrame(floatingAnimation);

// Cleanup function to cancel animation when page is hidden
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        cancelAnimationFrame(animationFrameId);
        startTime = null;
    } else {
        animationFrameId = requestAnimationFrame(floatingAnimation);
    }
});

// Custom Animation Demo
const customAnimationDemo = d3.select('.custom-animation-demo')
    .append('svg')
    .attr('width', '100%')
    .attr('height', '100%');

// Create a colorful particle system
const particles = Array.from({ length: 50 }, () => ({
    x: Math.random() * 500,
    y: Math.random() * 200,
    radius: Math.random() * 8 + 2,
    color: d3.interpolateRainbow(Math.random()),
    speed: Math.random() * 2 + 0.5,
    angle: Math.random() * Math.PI * 2
}));

// Add particles to SVG
const particleElements = customAnimationDemo.selectAll('circle')
    .data(particles)
    .enter()
    .append('circle')
    .attr('r', d => d.radius)
    .style('fill', d => d.color)
    .style('will-change', 'transform')  // Hint GPU preparation
    .style('transform', 'translate3d(0,0,0)');

// Custom animation using requestAnimationFrame
let particleAnimationId;
let particleStartTime;

function animateParticles(currentTime) {
    if (!particleStartTime) particleStartTime = currentTime;
    const elapsed = currentTime - particleStartTime;

    // Update each particle
    particles.forEach((particle, i) => {
        // Update position
        particle.x += Math.cos(particle.angle) * particle.speed;
        particle.y += Math.sin(particle.angle) * particle.speed;

        // Bounce off walls
        if (particle.x < 0 || particle.x > 500) particle.angle = Math.PI - particle.angle;
        if (particle.y < 0 || particle.y > 200) particle.angle = -particle.angle;

        // Update visual element using GPU-accelerated transform
        particleElements.nodes()[i].style.transform = `translate3d(${particle.x}px, ${particle.y}px, 0)`;
    });

    // Continue animation
    particleAnimationId = requestAnimationFrame(animateParticles);
}

// Start particle animation
particleAnimationId = requestAnimationFrame(animateParticles);

// Cleanup particle animation when page is hidden
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        cancelAnimationFrame(particleAnimationId);
        particleStartTime = null;
    } else {
        particleAnimationId = requestAnimationFrame(animateParticles);
    }
});