export type FileExtension = 
  | 'kt' 
  | 'java' 
  | 'xml' 
  | 'kts' 
  | 'gradle' 
  | 'cpp' 
  | 'c' 
  | 'h' 
  | 'py' 
  | 'rs' 
  | 'ts' 
  | 'tsx' 
  | 'js' 
  | 'jsx' 
  | 'json' 
  | 'yaml' 
  | 'yml' 
  | 'sql' 
  | 'sh' 
  | 'md' 
  | 'html' 
  | 'css' 
  | 'properties' 
  | 'txt';

export interface ProjectFile {
  id: string;
  name: string;
  path: string;
  extension: FileExtension;
  content: string;
  isFolder: boolean;
  children?: ProjectFile[];
  readOnly?: boolean;
  module?: 'app' | 'gradle' | 'manifest' | 'ndk' | 'scripts' | 'res' | 'docs';
}

export interface AndroidProject {
  id: string;
  name: string;
  packageName: string;
  versionName: string;
  versionCode: number;
  minSdk: number;
  targetSdk: number;
  templateType: 'compose_store' | 'calculator' | 'todo_notes' | 'camera_playground' | 'ndk_c_plus' | 'python_kivy' | 'fullstack_hybrid';
  files: ProjectFile[];
}

export type EditorMode = 'code' | 'split' | 'design';

export type LogLevel = 'V' | 'D' | 'I' | 'W' | 'E';

export interface LogcatEntry {
  id: string;
  timestamp: string;
  level: LogLevel;
  pid: number;
  tid: number;
  tag: string;
  message: string;
}

export type ToolWindowTab = 'logcat' | 'build' | 'terminal' | 'problems' | 'inspector' | 'deviceExplorer' | 'git' | 'profiler';

export interface GradleTask {
  name: string;
  status: 'pending' | 'running' | 'success' | 'failed';
  durationMs: number;
}

export interface DeviceSpec {
  id: string;
  name: string;
  apiLevel: number;
  screenDensity: string;
  resolution: { width: number; height: number };
  aspectRatio: string;
  type: 'phone' | 'foldable' | 'tablet';
}

export interface VisualComponentItem {
  id: string;
  type: 'Text' | 'Button' | 'Image' | 'Card' | 'Switch' | 'TextField' | 'FloatingActionButton' | 'Row' | 'Column' | 'Divider';
  label: string;
  props: Record<string, any>;
  children?: VisualComponentItem[];
}

export type PluginCategory = 'Languages' | 'UI & Compose' | 'NDK & C++' | 'Tools & VCS' | 'Themes' | 'AI & Testing';

export interface MarketplacePlugin {
  id: string;
  name: string;
  version: string;
  author: string;
  description: string;
  icon: string;
  category: PluginCategory;
  downloads: string;
  rating: number;
  installed: boolean;
  size: string;
  tags: string[];
}

export interface LanguageDefinition {
  id: string;
  name: string;
  extensions: FileExtension[];
  defaultExtension: FileExtension;
  keywords: string[];
  snippets: { label: string; code: string; desc: string }[];
  icon: string;
}
