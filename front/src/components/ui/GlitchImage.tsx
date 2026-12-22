import './Glitch.css';

const LAYERS = [0, 1, 2, 3, 4];

type Props = {
  src: string;
  // Vide si l'image ne fait que répéter un texte voisin.
  alt?: string;
  wrapperClassName: string;
  imageClassName: string;
  lazy?: boolean;
};

// Cinq copies superposées, décalées au survol. Seule la première compte pour un lecteur d'écran.
function GlitchImage({ src, alt = '', wrapperClassName, imageClassName, lazy = false }: Props) {
  return (
    <div className={wrapperClassName}>
      {LAYERS.map((layer) => (
        <img
          key={layer}
          src={src}
          alt={layer === 0 ? alt : ''}
          className={imageClassName}
          loading={lazy ? 'lazy' : undefined}
        />
      ))}
    </div>
  );
}

export default GlitchImage;
