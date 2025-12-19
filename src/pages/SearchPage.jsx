import { useEffect, useState } from "react";
import {
  Hits,
  Pagination,
  SearchBox,
  Highlight,
  Configure,
} from "react-instantsearch-hooks-web";
import { productsIndex } from "../config/algolia";

function ProductHit({ hit, onSelect }) {
  const handleSelect = () => {
    if (onSelect) {
      onSelect(hit);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleSelect();
    }
  };

  return (
    <article
      className="hit-card"
      role="button"
      tabIndex={0}
      onClick={handleSelect}
      onKeyDown={handleKeyDown}
    >
      <div className="hit-card__image">
        <img src={hit.image} alt={hit.name?.ar} loading="lazy" />
      </div>
      <div className="hit-card__body">
        <h3>
          <Highlight attribute="name.ar" hit={hit} />
        </h3>
        <p className="hit-card__brand">
          <Highlight attribute="brand_name.ar" hit={hit} />
        </p>

        <div className="hit-card__meta"></div>
      </div>
    </article>
  );
}

function SearchPage() {
  const [selectedHit, setSelectedHit] = useState(null);
  const [recoState, setRecoState] = useState({
    hits: [],
    status: "idle",
    error: null,
  });

  useEffect(() => {
    if (!selectedHit?.description?.ar) {
      setRecoState({ hits: [], status: "idle", error: null });
      return;
    }

    const truncatedQuery = selectedHit.description?.ar.slice(0, 500);
    if (!truncatedQuery.trim()) {
      setRecoState({ hits: [], status: "idle", error: null });
      return;
    }

    let isActive = true;
    setRecoState((prev) => ({ ...prev, status: "loading", error: null }));

    productsIndex
      .search(truncatedQuery, { 
        hitsPerPage: 6,
        filters: 'has_description:1'
      })
      .then(({ hits }) => {
        if (!isActive) return;
        const filteredHits = hits.filter(
          (hit) => hit.objectID !== selectedHit.objectID && hit.description?.ar
        );
        setRecoState({ hits: filteredHits, status: "loaded", error: null });
      })
      .catch((error) => {
        if (!isActive) return;
        setRecoState({ hits: [], status: "error", error });
      });

    return () => {
      isActive = false;
    };
  }, [selectedHit?.objectID, selectedHit?.description?.ar]);

  const closeModal = () => {
    setSelectedHit(null);
    setRecoState({ hits: [], status: "idle", error: null });
  };

  const handleSelectHit = (hit) => {
    setSelectedHit(hit);
  };

  const isRecoLoading = recoState.status === "loading";
  const recoError = recoState.status === "error" ? recoState.error : null;
  const hasRecommendations =
    recoState.hits.length > 0 && !isRecoLoading && !recoError;

  return (
    <div className="page search-page">
      <Configure filters="has_description:1" />
      <header className="page-header page-header--compact">
        <SearchBox placeholder="Search products" />
      </header>

      <section className="results results--grid">
        <Hits
          hitComponent={(props) => (
            <ProductHit {...props} onSelect={handleSelectHit} />
          )}
        />
        <Pagination />
      </section>

      {selectedHit && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={(event) => event.stopPropagation()}>
            <button
              className="modal__close"
              onClick={closeModal}
              aria-label="Close modal"
            >
              ×
            </button>
            <div className="modal__header">
              <div className="modal__header-product">
                <div className="modal__header-image">
                  <img
                    src={selectedHit.image}
                    alt={selectedHit.name?.ar}
                    loading="lazy"
                  />
                </div>
                <div>
                  <p className="eyebrow">{selectedHit.brand_name?.ar}</p>
                  <h2>{selectedHit.name?.ar}</h2>
                  <p>{selectedHit.description?.ar}</p>
                </div>
              </div>
            </div>
            <div className="modal__body">
              <div className="modal__content">
                <section className="recommendations modal__recommendations">
                  <div className="recommendations__header">
                    <h3>Recommended for you</h3>
                    <p>
                      Based on the selected product&apos;s visual description.
                    </p>
                  </div>
                  {isRecoLoading && (
                    <p className="recommendations__status">
                      Loading recommendations…
                    </p>
                  )}
                  {recoError && (
                    <p className="recommendations__status recommendations__status--error">
                      We couldn&apos;t load recommendations right now.
                    </p>
                  )}
                  {!isRecoLoading && !recoError && !hasRecommendations && (
                    <p className="recommendations__status">
                      No similar products to show yet.
                    </p>
                  )}
                  {hasRecommendations && (
                    <div className="recommendation-grid">
                      {recoState.hits.map((hit) => (
                        <article
                          key={hit.objectID}
                          className="recommendation-card recommendation-card--interactive"
                          role="button"
                          tabIndex={0}
                          onClick={() => handleSelectHit(hit)}
                          onKeyDown={(event) => {
                            if (event.key === "Enter" || event.key === " ") {
                              event.preventDefault();
                              handleSelectHit(hit);
                            }
                          }}
                        >
                          <div className="recommendation-card__image">
                            <img
                              src={hit.image}
                              alt={hit.name?.ar}
                              loading="lazy"
                            />
                          </div>
                          <div className="recommendation-card__body">
                            <p className="eyebrow">{hit.brand_name?.ar}</p>
                            <h3>{hit.name?.ar}</h3>
                            <p className="recommendation-card__description">
                              {hit.description?.ar}
                            </p>
                            <div className="recommendation-card__meta"></div>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </section>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default SearchPage;
