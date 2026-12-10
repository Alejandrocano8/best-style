import { getLandingContent, getPrototypeData } from "@/infrastructure/container";
import { getSessionUser } from "@/infrastructure/auth/session";
import { Prototype } from "@/components/prototype";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [data, landing, user] = await Promise.all([
    getPrototypeData.execute(),
    getLandingContent.execute(),
    getSessionUser(),
  ]);

  return <Prototype data={data} landing={landing} initialUser={user} />;
}
