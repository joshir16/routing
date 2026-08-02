import Link from "next/link";

export default function ProjectList() {
  return (
    <main>
      <h1>Project List</h1>

      <ul className="flex justify-between max-w-4/12 gap-3">
        <Link href="/projects/jobit">
          <li className="p-2">Jobit</li>
        </Link>
        <Link href="/projects/carrent">
          <li className="p-2">carrent</li>
        </Link>
        <Link href="/projects/hipnode">
          <li className="p-2">hipnode</li>
        </Link>
      </ul>
    </main>
  );
}
