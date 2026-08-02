export default async function ProjectDetails({
  params,
}: {
  params: React.ReactNode;
}) {
  const { name } = await params;
  return (
    <main>
      <h1>Project name : {name}</h1>
    </main>
  );
}
