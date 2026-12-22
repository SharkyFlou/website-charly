import type { TranslatedProject } from '../../hooks/useFilteredProjects';
import ImageSlider from '../ui/ImageSlider';
import SlideInOnScroll from '../ui/SlideInOnScroll';

function ProjectItem({ project }: { project: TranslatedProject }) {
  return (
    <li className='projects_item'>
      <SlideInOnScroll className='projects_item_container'>
        <article>
          <div className='projects_item_pic-wrap'>
            <ImageSlider
              slides={project.slides}
              path={project.path}
              title={project.title}
              alt={project.alt}
              startDelay={project.startDelay}
            />
            <h3 className='projects_item_title'>{project.title}</h3>
          </div>
          <div className='projects_item_info'>
            <p className='projects_item_text'>{project.description}</p>
            {project.languages.map((language) => (
              <a
                key={language.name}
                className='language_item_link'
                href={language.link}
                target='_blank'
                rel='noreferrer'
              >
                {language.name}
              </a>
            ))}
          </div>
        </article>
      </SlideInOnScroll>
    </li>
  );
}

export default ProjectItem;
