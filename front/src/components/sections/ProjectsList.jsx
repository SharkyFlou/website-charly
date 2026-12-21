import ProjectItem from './ProjectItem';

// Une page compte au plus 5 projets : une ligne de 2, puis une ligne de 3.
// Une ligne vide n'est pas rendue, sinon sa marge laisserait un vide.
const splitRows = (projects) =>
  [projects.slice(0, 2), projects.slice(2, 5), projects.slice(5)].filter((row) => row.length > 0);

function ProjectsList({ projects }) {
  return (
    <>
      {splitRows(projects).map((row, idx) => (
        <ul key={idx} className='projects_items'>
          {row.map((project) => (
            <ProjectItem key={project.id} project={project} />
          ))}
        </ul>
      ))}
    </>
  );
}

export default ProjectsList;
