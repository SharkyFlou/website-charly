import GlitchImage from '../ui/GlitchImage';
import SlideInOnScroll from '../ui/SlideInOnScroll';

type Props = { src: string; name: string; level: string };

function SkillItem({ src, name, level }: Props) {
  return (
    <SlideInOnScroll className='skill'>
      <GlitchImage src={src} wrapperClassName='img_container' imageClassName='skill_img' lazy />
      <p className='skill_text'>{name}</p>
      <p className='skill_level'>{level}</p>
    </SlideInOnScroll>
  );
}

export default SkillItem;
