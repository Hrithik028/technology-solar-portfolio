import { AnimatePresence, motion } from 'framer-motion';
import { destinations, profile, projects } from '../../data/portfolio';
import { useGalaxyStore } from '../../store/galaxyStore';

export function Overlay() {
  const currentDestination = useGalaxyStore((state) => state.currentDestination);
  const setDestination = useGalaxyStore((state) => state.setDestination);
  const selectedProjectId = useGalaxyStore((state) => state.selectedProjectId);
  const selectedDestinationInfoId = useGalaxyStore((state) => state.selectedDestinationInfoId);
  const selectProject = useGalaxyStore((state) => state.selectProject);
  const closeDestinationInfo = useGalaxyStore((state) => state.closeDestinationInfo);
  const reducedMotion = useGalaxyStore((state) => state.reducedMotion);
  const setReducedMotion = useGalaxyStore((state) => state.setReducedMotion);
  const muted = useGalaxyStore((state) => state.muted);
  const toggleMuted = useGalaxyStore((state) => state.toggleMuted);
  const skipIntro = useGalaxyStore((state) => state.skipIntro);

  const destination = destinations.find((item) => item.id === currentDestination) ?? destinations[0];
  const destinationProjects = projects.filter((project) => project.destination === destination.id);
  const selectedProject = projects.find((project) => project.id === selectedProjectId);
  const selectedDestinationInfo = destinations.find((item) => item.id === selectedDestinationInfoId);
  const selectedDestinationProjects = selectedDestinationInfo
    ? projects.filter((project) => project.destination === selectedDestinationInfo.id)
    : [];

  const focusedPlanet = destination.id !== 'overview' && destination.id !== 'core';

  return (
    <div className={`overlay ${focusedPlanet ? 'planet-focus' : ''}`}>
      <header className="top-bar" aria-label="Portfolio controls">
        <button className="icon-button wide" type="button" onClick={skipIntro}>
          Skip intro
        </button>
        <div className="control-cluster">
          <button
            className={`icon-button wide ${muted ? '' : 'active'}`}
            type="button"
            onClick={toggleMuted}
            aria-label={muted ? 'Play background music' : 'Pause background music'}
          >
            {muted ? 'Play music' : 'Pause music'}
          </button>
          <button
            className={`icon-button wide ${reducedMotion ? 'active' : ''}`}
            type="button"
            onClick={() => setReducedMotion(!reducedMotion)}
          >
            Reduced motion
          </button>
        </div>
      </header>

      <section className="hero-copy" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={destination.id}
            initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -14, filter: 'blur(8px)' }}
            transition={{ duration: reducedMotion ? 0.1 : 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="eyebrow">{destination.eyebrow}</p>
            <h1>{destination.title}</h1>
            <p className="subtitle">{destination.subtitle}</p>
            {destination.id === 'core' && (
              <p className="availability">
                {profile.location} - {profile.availability}
              </p>
            )}
          </motion.div>
        </AnimatePresence>
      </section>

      {false && (
      <aside className="glass-panel profile-panel mission-console" aria-label={`${destination.label} content`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={destination.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.45 }}
          >
            <div className="panel-heading">
              <div className="avatar-placeholder" aria-label="Profile image placeholder">
                JT
              </div>
              <div>
                <p className="eyebrow">{destination.label}</p>
                <h2>{destination.id === 'core' ? profile.name : destination.title}</h2>
              </div>
            </div>
            <div className="console-strip" aria-label="Current signal">
              <span>{destination.id === 'core' ? profile.roles : destination.subtitle}</span>
              <strong>{destination.tags.length} signals</strong>
            </div>
            <p className="panel-body">{destination.body}</p>
            <div className="tag-grid">
              {destination.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <div className="highlight-list">
              {destination.highlights.slice(0, 3).map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
            {destination.id === 'core' && (
              <div className="action-row">
                <button type="button" onClick={() => setDestination('software')}>
                  View Projects
                </button>
                <button type="button" onClick={() => setDestination('resume')}>
                  View Resume
                </button>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
                <button type="button" onClick={() => setDestination('launch')}>
                  Contact
                </button>
              </div>
            )}
            {destination.id === 'resume' && (
              <div className="action-row">
                <a href={profile.resumeUrl}>Preview Resume</a>
                <a href={profile.resumeUrl} download>
                  Download Resume
                </a>
              </div>
            )}
            {destination.id === 'launch' && <ContactBlock />}
            {destinationProjects.length > 0 && (
              <div className="project-list">
                {destinationProjects.map((project) => (
                  <button key={project.id} type="button" onClick={() => selectProject(project.id)}>
                    <span>{project.title}</span>
                    <small>{project.stack.slice(0, 3).join(' - ')}</small>
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </aside>
      )}

      <nav className="mini-nav" aria-label="Galaxy destinations">
        {destinations.map((item) => (
          <button
            key={item.id}
            type="button"
            className={item.id === destination.id ? 'active' : ''}
            onClick={() => setDestination(item.id)}
          >
            <span style={{ background: item.accent }} />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="minimap" aria-label="Galaxy minimap">
        {destinations.map((item) => {
          const left = 50 + item.position[0] * 3.8;
          const top = 50 + item.position[2] * 3.8;
          return (
            <button
              key={item.id}
              type="button"
              className={item.id === destination.id ? 'active' : ''}
              style={{ left: `${left}%`, top: `${top}%`, borderColor: item.accent }}
              onClick={() => setDestination(item.id)}
              aria-label={item.label}
            />
          );
        })}
      </div>

      <div className="readable-content" aria-label="Readable portfolio content">
        <h2>{destination.title}</h2>
        <p>{destination.body}</p>
        <ul>
          {destination.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {selectedDestinationInfo && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDestinationInfo}
          >
            <motion.article
              className="glass-panel project-modal destination-modal"
              initial={{ opacity: 0, scale: 0.94, y: 28 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 18 }}
              transition={{ duration: reducedMotion ? 0.1 : 0.32 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button className="close-button" type="button" onClick={closeDestinationInfo}>
                Close
              </button>
              <p className="eyebrow">{selectedDestinationInfo.label}</p>
              <h2>{selectedDestinationInfo.title}</h2>
              <p>{selectedDestinationInfo.body}</p>
              <div className="tag-grid">
                {selectedDestinationInfo.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <h3>Highlights</h3>
              <ul>
                {selectedDestinationInfo.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              {selectedDestinationProjects.length > 0 && (
                <>
                  <h3>Projects</h3>
                  <div className="project-list">
                    {selectedDestinationProjects.map((project) => (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => {
                          closeDestinationInfo();
                          selectProject(project.id);
                        }}
                      >
                        <span>{project.title}</span>
                        <small>{project.stack.slice(0, 3).join(' - ')}</small>
                      </button>
                    ))}
                  </div>
                </>
              )}
              {selectedDestinationInfo.id === 'resume' && (
                <div className="action-row modal-actions">
                  <a href={profile.resumeUrl}>Preview Resume</a>
                  <a href={profile.resumeUrl} download>
                    Download Resume
                  </a>
                </div>
              )}
              {selectedDestinationInfo.id === 'launch' && (
                <div className="action-row modal-actions">
                  <a href={profile.github} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn
                  </a>
                </div>
              )}
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => selectProject(null)}
          >
            <motion.article
              className="glass-panel project-modal"
              initial={{ opacity: 0, scale: 0.94, y: 28 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 18 }}
              transition={{ duration: reducedMotion ? 0.1 : 0.32 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button className="close-button" type="button" onClick={() => selectProject(null)}>
                Close
              </button>
              <p className="eyebrow">Project Object</p>
              <h2>{selectedProject.title}</h2>
              <p>{selectedProject.summary}</p>
              <div className="tag-grid">
                {selectedProject.stack.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
              <h3>Key Features</h3>
              <ul>
                {selectedProject.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <h3>Challenge Solved</h3>
              <p>{selectedProject.challenge}</p>
              <div className="placeholder-grid">
                <div>Architecture image placeholder</div>
                <div>Screenshots placeholder</div>
              </div>
              <div className="action-row">
                <a href={selectedProject.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
                <a href="#" aria-label={`${selectedProject.title} demo placeholder`}>
                  Demo
                </a>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ContactBlock() {
  return (
    <form className="contact-form">
      <label>
        Name
        <input type="text" name="name" placeholder="Your name" />
      </label>
      <label>
        Email
        <input type="email" name="email" placeholder="you@example.com" />
      </label>
      <label>
        Message
        <textarea name="message" rows={3} placeholder="Let's talk about a role or project." />
      </label>
      <button type="button">Prepare Contact</button>
      <p>Open to product, platform, AI, and data engineering conversations.</p>
    </form>
  );
}
