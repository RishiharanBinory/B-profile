type ContainerProps = { children: React.ReactNode; className?: string };

// Shared page width and side padding for every section
export default function Container({ children, className = "" }: ContainerProps) {
  return <div className={`mx-auto w-full max-w-[90rem] px-6 md:px-10 lg:px-16 ${className}`}>{children}</div>;
}