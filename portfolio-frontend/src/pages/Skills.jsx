const Skills = () => {
  const technicalSkills = {
    "Programming Languages": [
      { name: "Python", level: 90 },
      { name: "SQL", level: 85 }
    ],
    "Machine Learning & AI": [
      { name: "TensorFlow", level: 88 },
      { name: "PyTorch", level: 85 },
      { name: "Scikit-learn", level: 92 },
      { name: "LangChain", level: 80 },
      { name: "Computer Vision (cv2)", level: 85 },
      { name: "Natural Language Processing", level: 87 }
    ],
    "Data Analysis": [
      { name: "Pandas", level: 90 },
      { name: "NumPy", level: 88 },
      { name: "Matplotlib", level: 85 },
      { name: "Seaborn", level: 85 }
    ],
    "Tools & Platforms": [
      { name: "MS Excel (Advanced)", level: 95 },
      { name: "MS Power BI (Advanced)", level: 90 },
      { name: "Jupyter Notebook", level: 92 },
      { name: "Google Colab", level: 90 },
      { name: "MySQL", level: 85 }
    ]
  };

  const softSkills = [
    "Leadership Quality",
    "Time Management",
    "Critical Thinking",
    "Conflict Management"
  ];

  const domains = [
    {
      name: "Machine Learning",
      icon: "🤖",
      description: "Building predictive models and intelligent systems"
    },
    {
      name: "Deep Learning",
      icon: "🧠",
      description: "Neural networks, CNNs, and advanced architectures"
    },
    {
      name: "Natural Language Processing",
      icon: "💬",
      description: "Text analysis, language models, and conversational AI"
    },
    {
      name: "Computer Vision",
      icon: "👁️",
      description: "Image processing, object detection, and medical imaging"
    },
    {
      name: "Data Visualization",
      icon: "📊",
      description: "Creating compelling visual narratives from data"
    },
    {
      name: "Generative AI",
      icon: "✨",
      description: "Large Language Models and generative applications"
    }
  ];

  return (
    <div className="page">
      <section className="section section-gray">
        <div className="container">
          <h1 className="section-title">Technical Skills</h1>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            {Object.entries(technicalSkills).map(([category, skills]) => (
              <div key={category} className="card">
                <h2 className="text-2xl font-bold mb-6 text-dark" style={{
                  borderBottom: '2px solid #3b82f6',
                  paddingBottom: '0.5rem'
                }}>
                  {category}
                </h2>
                <div className="grid grid-2" style={{ gap: '1.5rem' }}>
                  {skills.map((skill) => (
                    <div key={skill.name} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span className="font-medium text-dark">{skill.name}</span>
                        <span className="text-sm text-gray">{skill.level}%</span>
                      </div>
                      <div className="progress-bar">
                        <div
                          className="progress-fill"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <h2 className="section-title">Areas of Expertise</h2>

          <div className="grid grid-3">
            {domains.map((domain) => (
              <div key={domain.name} className="card card-hover text-center" style={{ backgroundColor: '#f9fafb' }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>{domain.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-dark">{domain.name}</h3>
                <p className="text-gray">{domain.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-gray">
        <div className="container">
          <h2 className="section-title">Soft Skills</h2>

          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
            {softSkills.map((skill, index) => (
              <div key={skill} className="card card-hover text-center">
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
                  <span className="text-white font-bold text-lg">{index + 1}</span>
                </div>
                <h3 className="text-lg font-semibold text-dark">{skill}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <h2 className="section-title">Learning & Development</h2>

          <div className="grid grid-2" style={{ gap: '3rem' }}>
            <div className="card" style={{
              background: 'linear-gradient(135deg, #eff6ff 0%, #f3e8ff 100%)'
            }}>
              <h3 className="text-2xl font-bold mb-6 text-dark">Current Focus</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start' }}>
                  <div style={{
                    width: '0.75rem',
                    height: '0.75rem',
                    backgroundColor: '#3b82f6',
                    borderRadius: '50%',
                    marginTop: '0.5rem',
                    marginRight: '1rem',
                    flexShrink: 0
                  }}></div>
                  <div>
                    <h4 className="font-semibold text-dark">Advanced Deep Learning</h4>
                    <p className="text-gray">Exploring transformer architectures and attention mechanisms</p>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start' }}>
                  <div style={{
                    width: '0.75rem',
                    height: '0.75rem',
                    backgroundColor: '#3b82f6',
                    borderRadius: '50%',
                    marginTop: '0.5rem',
                    marginRight: '1rem',
                    flexShrink: 0
                  }}></div>
                  <div>
                    <h4 className="font-semibold text-dark">MLOps & Production Systems</h4>
                    <p className="text-gray">Learning deployment strategies and model monitoring</p>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start' }}>
                  <div style={{
                    width: '0.75rem',
                    height: '0.75rem',
                    backgroundColor: '#3b82f6',
                    borderRadius: '50%',
                    marginTop: '0.5rem',
                    marginRight: '1rem',
                    flexShrink: 0
                  }}></div>
                  <div>
                    <h4 className="font-semibold text-dark">Large Language Models</h4>
                    <p className="text-gray">Fine-tuning and optimizing LLMs for specific use cases</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card" style={{
              background: 'linear-gradient(135deg, #dcfce7 0%, #dbeafe 100%)'
            }}>
              <h3 className="text-2xl font-bold mb-6 text-dark">Achievements</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{
                    width: '2rem',
                    height: '2rem',
                    backgroundColor: '#16a34a',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '1rem'
                  }}>
                    <svg className="icon text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                  </div>
                  <span className="text-dark">90%+ accuracy in medical AI projects</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{
                    width: '2rem',
                    height: '2rem',
                    backgroundColor: '#3b82f6',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '1rem'
                  }}>
                    <svg className="icon text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M13 10V3L4 14h7v7l9-11h-7z"/>
                    </svg>
                  </div>
                  <span className="text-dark">20% memory optimization in RAG systems</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{
                    width: '2rem',
                    height: '2rem',
                    backgroundColor: '#9333ea',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '1rem'
                  }}>
                    <svg className="icon text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4"/>
                    </svg>
                  </div>
                  <span className="text-dark">40% faster prototype development</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{
                    width: '2rem',
                    height: '2rem',
                    backgroundColor: '#d97706',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '1rem'
                  }}>
                    <svg className="icon text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/>
                    </svg>
                  </div>
                  <span className="text-dark">Multiple certified courses completed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Skills;