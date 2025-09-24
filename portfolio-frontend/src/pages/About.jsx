const About = () => {
  return (
    <div className="page">
      <section className="section section-gray">
        <div className="container">
          <h1 className="section-title">About Me</h1>

          <div className="grid grid-2" style={{ gap: '3rem', alignItems: 'center' }}>
            <div>
              <div className="card">
                <h2 className="text-2xl font-bold mb-6 text-dark">
                  AI & ML Engineer with a Passion for Innovation
                </h2>
                <p className="text-gray mb-6" style={{ lineHeight: '1.75' }}>
                  I am Vishnu Nallendran, a dedicated AI and Machine Learning Engineer currently pursuing
                  my Bachelor of Technology in Information Technology with a CGPA of 7.84. My journey in
                  data science and artificial intelligence is driven by a deep curiosity about how
                  intelligent systems can transform real-world challenges.
                </p>
                <p className="text-gray mb-6" style={{ lineHeight: '1.75' }}>
                  With hands-on experience in deep learning, natural language processing, and computer
                  vision, I specialize in building end-to-end AI solutions. From brain tumor classification
                  using U-Net architectures to developing multi-document RAG systems, I enjoy creating
                  practical applications that make a meaningful impact.
                </p>
                <p className="text-gray" style={{ lineHeight: '1.75' }}>
                  My approach combines strong technical skills with effective communication and leadership
                  qualities, allowing me to bridge the gap between complex AI concepts and practical
                  business solutions.
                </p>
              </div>
            </div>

            <div>
              <div className="card mb-8">
                <h3 className="text-xl font-semibold mb-4 text-dark">Education</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ borderLeft: '4px solid #3b82f6', paddingLeft: '1rem' }}>
                    <h4 className="font-semibold">Bachelor of Technology - Information Technology</h4>
                    <p className="text-gray">2022 - May 2026</p>
                    <p className="text-sm text-gray">CGPA: 7.84</p>
                  </div>
                  <div style={{ borderLeft: '4px solid #3b82f6', paddingLeft: '1rem' }}>
                    <h4 className="font-semibold">Higher Secondary Certificate (HSC)</h4>
                    <p className="text-gray">2020 - April 2021</p>
                    <p className="text-sm text-gray">Percentage: 92.46%</p>
                  </div>
                  <div style={{ borderLeft: '4px solid #3b82f6', paddingLeft: '1rem' }}>
                    <h4 className="font-semibold">Secondary School Leaving Certificate (SSLC)</h4>
                    <p className="text-gray">2018 - April 2019</p>
                    <p className="text-sm text-gray">Percentage: 92.2%</p>
                  </div>
                </div>
              </div>

              <div className="card">
                <h3 className="text-xl font-semibold mb-4 text-dark">Personal Values</h3>
                <div className="grid grid-2" style={{ gap: '1rem' }}>
                  <div className="text-center p-4" style={{ backgroundColor: '#eff6ff', borderRadius: '0.5rem' }}>
                    <div style={{
                      width: '3rem',
                      height: '3rem',
                      backgroundColor: '#3b82f6',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 0.5rem auto'
                    }}>
                      <svg className="icon text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                      </svg>
                    </div>
                    <p className="font-medium text-dark">Innovation</p>
                  </div>
                  <div className="text-center p-4" style={{ backgroundColor: '#dcfce7', borderRadius: '0.5rem' }}>
                    <div style={{
                      width: '3rem',
                      height: '3rem',
                      backgroundColor: '#16a34a',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 0.5rem auto'
                    }}>
                      <svg className="icon text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"/>
                      </svg>
                    </div>
                    <p className="font-medium text-dark">Leadership</p>
                  </div>
                  <div className="text-center p-4" style={{ backgroundColor: '#f3e8ff', borderRadius: '0.5rem' }}>
                    <div style={{
                      width: '3rem',
                      height: '3rem',
                      backgroundColor: '#9333ea',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 0.5rem auto'
                    }}>
                      <svg className="icon text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4"/>
                      </svg>
                    </div>
                    <p className="font-medium text-dark">Analytics</p>
                  </div>
                  <div className="text-center p-4" style={{ backgroundColor: '#fef3c7', borderRadius: '0.5rem' }}>
                    <div style={{
                      width: '3rem',
                      height: '3rem',
                      backgroundColor: '#d97706',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 0.5rem auto'
                    }}>
                      <svg className="icon text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M13 10V3L4 14h7v7l9-11h-7z"/>
                      </svg>
                    </div>
                    <p className="font-medium text-dark">Excellence</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <h2 className="section-title">Certifications & Achievements</h2>

          <div className="grid grid-3">
            <div className="card-sm card-hover text-center" style={{ backgroundColor: '#f9fafb' }}>
              <div style={{
                width: '4rem',
                height: '4rem',
                backgroundColor: '#3b82f6',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1rem auto'
              }}>
                <svg className="icon-lg text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L3.09 8.26l1.65 1.09L12 4.35l7.26 5-1.65-1.09L12 2zm0 3L3.09 12.26l1.65 1.09L12 8.35l7.26 5-1.65-1.09L12 5z"/>
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-center mb-3">
                Data Science Internship Training
              </h3>
              <p className="text-gray text-center text-sm mb-2">
                Internshala • Feb 2025 - July 2025
              </p>
              <p className="text-gray text-center text-sm">
                Placement-guarantee program with practical exposure to analytics, ML, NLP,
                and data visualization tools.
              </p>
            </div>

            <div className="card-sm card-hover text-center" style={{ backgroundColor: '#f9fafb' }}>
              <div style={{
                width: '4rem',
                height: '4rem',
                backgroundColor: '#16a34a',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1rem auto'
              }}>
                <svg className="icon-lg text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-center mb-3">
                NSDC Certification - Skill India
              </h3>
              <p className="text-gray text-center text-sm mb-2">
                Government of India
              </p>
              <p className="text-gray text-center text-sm">
                Government-recognized training under the National Skill Development Corporation,
                validating industry-relevant skills.
              </p>
            </div>

            <div className="card-sm card-hover text-center" style={{ backgroundColor: '#f9fafb' }}>
              <div style={{
                width: '4rem',
                height: '4rem',
                backgroundColor: '#9333ea',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1rem auto'
              }}>
                <svg className="icon-lg text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"/>
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-center mb-3">
                Senior Grade Typewriting
              </h3>
              <p className="text-gray text-center text-sm mb-2">
                Government of Tamil Nadu • First Class
              </p>
              <p className="text-gray text-center text-sm">
                Certified at 45 WPM in official Government Technical Examination
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-gray">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-8 text-dark">Ready to Collaborate?</h2>
          <p className="text-lg text-gray mb-8">
            I'm always excited to work on innovative AI projects and collaborate with
            like-minded professionals. Let's build something amazing together!
          </p>
          <div className="flex gap-4 justify-center" style={{ flexDirection: 'column', alignItems: 'center' }}>
            <a
              href="mailto:vishnu2tensor2agent@gmail.com"
              className="btn-primary"
              style={{ textDecoration: 'none' }}
            >
              Get In Touch
            </a>
            <a
              href="https://www.linkedin.com/in/vishnu-data-scientist/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ textDecoration: 'none' }}
            >
              Connect on LinkedIn
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;