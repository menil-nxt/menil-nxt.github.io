import re

with open('index.html', 'r') as f:
    html = f.read()

new_content = """        <div class="expertise-header" data-aos="fade-right">
          <span class="badge">My Journey</span>
          <h2>My Path in <span>Software Engineering</span></h2>
          <p>A timeline of my education, skill development, and ongoing journey to becoming a full-stack developer.</p>
        </div>

        <div class="expertise-cards">
          <div class="exp-card red-card card-1" data-aos="fade-up">
            <div class="card-pin"></div>
            <span class="card-num">2023 - 2026</span>
            <h3>BSc. Information Technology</h3>
            <p>Marwadi University, Rajkot. Currently pursuing my degree, building a strong foundation in computer science and software engineering principles.</p>
          </div>
          
          <div class="exp-card red-card card-2" data-aos="fade-up" data-aos-delay="100">
            <div class="card-pin"></div>
            <span class="card-num">2022 - 2023</span>
            <h3>Higher Secondary (Science)</h3>
            <p>School of Science, Rajkot. Completed my higher secondary education with a strong focus on mathematics and analytical problem-solving.</p>
          </div>

          <div class="exp-card white-card card-3" data-aos="fade-up" data-aos-delay="200">
            <div class="card-pin"></div>
            <span class="card-num">2023 - Present</span>
            <h3>Frontend Development</h3>
            <p>Mastered modern web development using HTML, CSS, JavaScript, and React.js. Created multiple interactive and scalable web applications.</p>
          </div>

          <div class="exp-card white-card card-4" data-aos="fade-up" data-aos-delay="300">
            <div class="card-pin"></div>
            <span class="card-num">2024 - Present</span>
            <h3>MERN Stack Exploration</h3>
            <p>Expanding skills into full-stack development, working with MongoDB, Express.js, and Node.js to build complete architectures.</p>
          </div>
        </div>"""

pattern = re.compile(r'<div class="expertise-header".*?</div>\s*</div>', re.DOTALL)
html = pattern.sub(new_content + "\n      </div>", html)

with open('index.html', 'w') as f:
    f.write(html)
print("Content updated.")
