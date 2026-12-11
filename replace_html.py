import re

with open('index.html', 'r') as f:
    html = f.read()

new_html = """    <!-- Expertise Section Design -->
    <section class="expertise" id="roadmap">
      <div class="expertise-container">
        
        <!-- SVG Curved Dashed Line (Desktop Only) -->
        <svg class="expertise-curve" viewBox="0 0 1000 800" preserveAspectRatio="none">
          <!-- A path that connects the cards. 
               Card 1 (Right) -> Card 2 (Left) -> Card 3 (Right) -> Card 4 (Left) 
          -->
          <path d="M 750,150 C 400,150 250,300 250,400 C 250,550 700,500 700,600 C 700,750 300,700 300,800" 
                fill="transparent" 
                stroke="var(--main-color)" 
                stroke-width="2" 
                stroke-dasharray="8 8" />
        </svg>

        <div class="expertise-header" data-aos="fade-right">
          <span class="badge">My Expertise</span>
          <h2>Building Modern Digital Solutions with <span>Code</span></h2>
          <p>Combining frontend development, backend systems, and modern web technologies to create scalable and impactful digital experiences.</p>
        </div>

        <div class="expertise-cards">
          <div class="exp-card red-card card-1" data-aos="fade-up">
            <div class="card-pin"></div>
            <span class="card-num">01</span>
            <h3>Frontend Development</h3>
            <p>Crafting responsive and interactive user interfaces using React, JavaScript, HTML/CSS, and modern frontend technologies to deliver seamless experiences.</p>
          </div>
          
          <div class="exp-card red-card card-2" data-aos="fade-up" data-aos-delay="100">
            <div class="card-pin"></div>
            <span class="card-num">02</span>
            <h3>Backend Development</h3>
            <p>Building secure APIs, server-side applications, and database integrations using Node.js, Express, and scalable architectures.</p>
          </div>

          <div class="exp-card white-card card-3" data-aos="fade-up" data-aos-delay="200">
            <div class="card-pin"></div>
            <span class="card-num">03</span>
            <h3>Database Management</h3>
            <p>Designing schemas and managing data with MongoDB and SQL databases to ensure fast, reliable, and secure data storage.</p>
          </div>

          <div class="exp-card white-card card-4" data-aos="fade-up" data-aos-delay="300">
            <div class="card-pin"></div>
            <span class="card-num">04</span>
            <h3>Software Engineering</h3>
            <p>Applying best practices in version control, clean code architecture, problem-solving, and deployment pipelines.</p>
          </div>
        </div>
      </div>
    </section>"""

# We need to replace everything from <!-- Roadmap Section Design --> to </section> before <!-- Service Section Design -->
pattern = re.compile(r'<!-- Roadmap Section Design -->.*?</section>', re.DOTALL)
html = pattern.sub(new_html, html)

with open('index.html', 'w') as f:
    f.write(html)
print("HTML updated.")
