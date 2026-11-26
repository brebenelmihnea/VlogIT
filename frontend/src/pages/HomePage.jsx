import { useApp } from '../context/useApp';
import { BackgroundArt } from '../components/BackgroundArt';
import { ITLogoMark, PlayIcon, HeartIcon } from '../components/Icons';

export function HomePage({ navigate, onOpenVlog }) {
  const { currentUser, vlogs } = useApp();
  const topVlogs = [...vlogs].sort((a, b) => b.likes - a.likes).slice(0, 3);

  return (
    <div className="page page--home">
      <BackgroundArt variant="home" />

      <section className="home-hero">
        <div className="home-hero__logo">
          <ITLogoMark size={200} color="#2B4ED6" outlineColor="#000000" />
        </div>
        <h1 className="home-hero__title">VLOGS</h1>
        <p className="home-hero__subtitle">~ Contest for the best IT vlogger ~</p>

        <div className="home-hero__actions">
          <button
            type="button"
            className="btn-dark"
            onClick={() => navigate('/vlogs')}
          >
            Explorează Vloguri
          </button>
          <button
            type="button"
            className="btn-outline-blue"
            onClick={() => navigate(currentUser ? '/profile' : '/register')}
          >
            {currentUser ? 'Postează un Vlog' : 'Devino Influencer IT'}
          </button>
        </div>
      </section>

      <section className="home-banner">
        <h2 className="home-banner__text">
          {currentUser
            ? 'Ai intrat în cont! Hatz cu vlog'
            : 'Bine ai venit la platforma de vloguri a departamentului de IT!'}
        </h2>
      </section>

      <section className="home-story">
        <div className="home-featured">
          <div className="home-featured__header">
            <h3>TOP VLOGURI ÎN CONCURS</h3>
            <button
              type="button"
              className="btn-gray btn-gray--sm"
              onClick={() => navigate('/vlogs')}
            >
              Vezi toate vlogurile →
            </button>
          </div>

          {topVlogs.length === 0 ? (
            <div className="empty-state">
              <p>Încă nu a fost postat niciun vlog. Fii primul influencer IT!</p>
              <button
                type="button"
                className="btn-gray btn-gray--sm"
                onClick={() => navigate(currentUser ? '/profile' : '/register')}
              >
                {currentUser ? 'Postează primul vlog' : 'Creează cont'}
              </button>
            </div>
          ) : (
            <div className="home-featured__grid">
              {topVlogs.map((vlog, idx) => (
                <article
                  key={vlog.id}
                  className="home-featured__item"
                  onClick={() => onOpenVlog(vlog)}
                >
                  <div className="home-featured__rank">#{idx + 1}</div>
                  <div className="vlog-thumb vlog-thumb--featured">
                    {vlog.thumbnail ? (
                      <img src={vlog.thumbnail} alt={vlog.title} />
                    ) : (
                      <div className="vlog-thumb__placeholder" />
                    )}
                    <span className="vlog-thumb__play">
                      <PlayIcon size={52} />
                    </span>
                  </div>
                  <div className="home-featured__meta">
                    <h4>{vlog.title}</h4>
                    <div className="home-featured__stats">
                      <span>{vlog.views} views</span>
                      <span className="home-featured__likes">
                        <HeartIcon size={18} filled />
                        {vlog.likes}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
