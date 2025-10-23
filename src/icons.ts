// src/icons.ts
import {
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiHtml5,
  SiCss3,
  SiNodedotjs,
  SiExpress,
  SiOpenjdk,
  SiGit,
  SiSanity,
  SiMongodb,
  SiUnity,
  SiSharp,
  SiCplusplus,
  SiOpengl,
  SiGodotengine,
  SiBlender,
  SiRust
} from 'react-icons/si';

export const stackIcons = {
  frontend: [
    { name: 'React', icon: SiReact },
    { name: 'TypeScript', icon: SiTypescript },
    { name: 'Tailwind CSS', icon: SiTailwindcss },
    { name: 'HTML5', icon: SiHtml5 },
    { name: 'CSS3', icon: SiCss3 },
  ],
  backend: [
    { name: 'Node.js', icon: SiNodedotjs },
    { name: 'Express', icon: SiExpress },
    { name: 'Java', icon: SiOpenjdk },
    { name: 'Rust', icon: SiRust },
    { name: 'Git', icon: SiGit },
    { name: 'Sanity', icon: SiSanity },
    { name: 'MongoDB', icon: SiMongodb },
  ],
  gamedev: [
    { name: 'Unity', icon: SiUnity },
    { name: 'C#', icon: SiSharp },
    { name: 'C++', icon: SiCplusplus },
    { name: 'OpenGL', icon: SiOpengl },
    { name: 'Godot', icon: SiGodotengine },
    { name: 'Blender', icon: SiBlender },
    { name: 'Java', icon: SiOpenjdk },
  ],
};
