import React, { Component } from "react";
import classNames from "classnames";
import projects from "./projectsData";
import "../styles/projectsMenu.css";

export default class ProjectsMenu extends Component {
  constructor(props) {
    super(props);
    this.state = {
      activeProject: 1,
      expandedVideo: false,
    };
    // Preload click sound
    this.clickSound = new Audio(process.env.PUBLIC_URL + "/click-sound.mp3");
  }

  handleProjectClick = (project) => {
    this.setState({
      activeProject: project,
    });
  };

  toggleVideoExpand = () => {
    // Play click sound
    if (this.clickSound) {
      this.clickSound.currentTime = 0;
      this.clickSound.play();
    }
    this.setState({
      expandedVideo: !this.state.expandedVideo,
    });
  };

  renderContent = (projects) => {
    return projects.map((project, index) => (
      <div key={index} className={`project-sub-container-${index + 1}`}>
        <h3>{project.title}</h3>
        {project.youtubeId ? (
          <>
            <div 
              className="youtube-container" 
              onClick={this.toggleVideoExpand}
              style={{ cursor: 'pointer' }}
            >
              <iframe
                width="100%"
                height="200"
                src={`https://www.youtube.com/embed/${project.youtubeId}?start=5`}
                title={project.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            {this.state.expandedVideo && (
              <div className="video-modal" onClick={this.toggleVideoExpand}>
                <div className="video-modal-content" onClick={(e) => e.stopPropagation()}>
                  <span className="close-modal" onClick={this.toggleVideoExpand}>&times;</span>
                  <iframe
                    width="100%"
                    height="500"
                    src={`https://www.youtube.com/embed/${project.youtubeId}?start=5&autoplay=1`}
                    title={project.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            )}
          </>
        ) : (
          <img src={project.image} alt={project.title}></img>
        )}
        <div>{project.description}</div>
        <div className="link-container">
          <a href={project.artstation} target="_blank" rel="noopener noreferrer">
            ARTSTATION
          </a>
        </div>
      </div>
    ));
  };

  render() {
    const { activeProject } = this.state;
    const projectItems = ["PROJECT ONE", "PROJECT TWO", "PROJECT THREE"];

    return (
      <div className="project-menu">
        <div className="project-items-container">
          {projectItems.map((item, index) => (
            <div
              key={index}
              className={classNames("project-item", {
                activeProject: activeProject === index + 1,
              })}
              onClick={() => this.handleProjectClick(index + 1)}
            >
              <h2 className="title">{item}</h2>
            </div>
          ))}
        </div>
        <div className="project-sub-container">
          {this.renderContent([projects[activeProject]])}
        </div>
      </div>
    );
  }
}
