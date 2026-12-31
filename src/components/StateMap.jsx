import { useLayoutEffect, useRef, useState } from 'react';
import indiaMap from '@svg-maps/india';

export default function StateMap({ counts, selected, onSelect }) {
  const svgRef = useRef(null);
  const pathRefs = useRef(new Map());
  const [labelPositions, setLabelPositions] = useState({});
  const highestCount = Math.max(0, ...Object.values(counts).map((count) => Number(count) || 0));
  const isDataState = (name) => Object.prototype.hasOwnProperty.call(counts, name);

  useLayoutEffect(() => {
    if (!svgRef.current) return undefined;

    const frame = window.requestAnimationFrame(() => {
      const nextPositions = {};
      for (const location of indiaMap.locations) {
        if (!isDataState(location.name)) continue;
        const path = pathRefs.current.get(location.id);
        if (!path) continue;
        const bounds = path.getBBox();
        if (bounds.width > 0 && bounds.height > 0) {
          nextPositions[location.id] = {
            x: bounds.x + bounds.width / 2,
            y: bounds.y + bounds.height / 2,
          };
        }
      }
      setLabelPositions(nextPositions);
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  function toggleState(name) {
    onSelect(selected === name ? '' : name);
  }

  function handleStateKeyDown(event, name) {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    toggleState(name);
  }

  const delhiCount = Number(counts.Delhi) || 0;

  return (
    <section className="state-map-panel" aria-labelledby="state-map-heading">
      <h2 className="state-map-heading" id="state-map-heading">Matches by state</h2>
      <svg
        ref={svgRef}
        className="state-map-svg"
        viewBox={indiaMap.viewBox}
        role="group"
        aria-label="India map with company matches by state"
      >
        {indiaMap.locations.map((location) => {
          const dataState = isDataState(location.name);
          const count = Number(counts[location.name]) || 0;
          const isSelected = dataState && selected === location.name;
          const relativeShade = highestCount > 0
            ? 20 + Math.round((count / highestCount) * 70)
            : 20;
          const pathStyle = dataState && !isSelected
            ? {
                fill: `color-mix(in srgb, var(--lavender) ${100 - relativeShade}%, var(--purple) ${relativeShade}%)`,
              }
            : undefined;

          return (
            <g key={location.id}>
              <path
                ref={(element) => {
                  if (element) pathRefs.current.set(location.id, element);
                  else pathRefs.current.delete(location.id);
                }}
                className={`state-map-region${dataState ? ' is-data-state' : ''}${isSelected ? ' is-selected' : ''}`}
                d={location.path}
                style={pathStyle}
                tabIndex={dataState ? 0 : undefined}
                role={dataState ? 'button' : undefined}
                aria-pressed={dataState ? isSelected : undefined}
                aria-label={dataState ? `${location.name}, ${count} ${count === 1 ? 'match' : 'matches'}` : undefined}
                aria-hidden={dataState ? undefined : 'true'}
                focusable={dataState ? 'true' : 'false'}
                onClick={dataState ? () => toggleState(location.name) : undefined}
                onKeyDown={dataState ? (event) => handleStateKeyDown(event, location.name) : undefined}
              />
              {dataState && labelPositions[location.id] && (
                <text
                  className={`state-map-count${isSelected ? ' is-selected' : ''}`}
                  x={labelPositions[location.id].x}
                  y={labelPositions[location.id].y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  aria-hidden="true"
                >
                  {count}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <button
        className={`state-map-delhi${selected === 'Delhi' ? ' is-selected' : ''}`}
        type="button"
        aria-pressed={selected === 'Delhi'}
        onClick={() => toggleState('Delhi')}
      >
        Delhi ({delhiCount})
      </button>
      <p className="state-map-attribution">
        Map: <a href="https://github.com/VictorCazanave/svg-maps">@svg-maps/india</a>,{' '}
        <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>
      </p>
    </section>
  );
}
