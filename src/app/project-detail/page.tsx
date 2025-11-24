import type { Metadata } from 'next';
import ProjectDetailInteractive from './components/ProjectDetailInteractive';

type Props = {
  searchParams: { project?: string };
};

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const project = searchParams.project || '@Web3Project';
  const projectName = project.replace('@', '');
  
  return {
    title: `${project} - Bead`,
    description: `Track ${project} with AI-powered updates and insights`,
    openGraph: {
      title: `${project} on Bead`,
      description: 'Get real-time updates and AI-powered insights',
      images: [`/api/og?project=${encodeURIComponent(project)}&type=project`],
    },
    other: {
      // Farcaster Mini App Embed for specific project
      'fc:miniapp': JSON.stringify({
        version: '1',
        imageUrl: `https://bead-app.vercel.app/api/og?project=${encodeURIComponent(project)}&type=project`,
        button: {
          title: `📊 Track ${projectName}`,
          action: {
            type: 'launch_miniapp',
            url: `https://bead-app.vercel.app/project-detail?project=${encodeURIComponent(project)}`,
            name: 'Bead',
            splashImageUrl: 'https://bead-app.vercel.app/icon.png',
            splashBackgroundColor: '#0A0B0D'
          }
        }
      }),
      // Backward compatibility
      'fc:frame': JSON.stringify({
        version: '1',
        imageUrl: `https://bead-app.vercel.app/api/og?project=${encodeURIComponent(project)}&type=project`,
        button: {
          title: `📊 Track ${projectName}`,
          action: {
            type: 'launch_frame',
            url: `https://bead-app.vercel.app/project-detail?project=${encodeURIComponent(project)}`,
            name: 'Bead',
            splashImageUrl: 'https://bead-app.vercel.app/icon.png',
            splashBackgroundColor: '#0A0B0D'
          }
        }
      }),
    },
  };
}

export default function ProjectDetailPage() {
  return <ProjectDetailInteractive />;
}