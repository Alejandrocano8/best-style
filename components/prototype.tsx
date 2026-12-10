"use client";

import { NavProvider, useNav, type ScreenId } from "@/components/nav-context";
import { Landing } from "@/components/screens/landing";
import { Login } from "@/components/screens/login";
import { RegistroCliente } from "@/components/screens/registro-cliente";
import { DashboardCliente } from "@/components/screens/dashboard-cliente";
import { Mascotas } from "@/components/screens/mascotas";
import { RegistroMascota } from "@/components/screens/registro-mascota";
import { HistorialMascota } from "@/components/screens/historial-mascota";
import { AgendarCita } from "@/components/screens/agendar-cita";
import { MisCitas } from "@/components/screens/mis-citas";
import { DashboardAdmin } from "@/components/screens/dashboard-admin";
import { GestionCitas } from "@/components/screens/gestion-citas";
import { GestionClientes } from "@/components/screens/gestion-clientes";
import { GestionServicios } from "@/components/screens/gestion-servicios";
import { GestionUsuarios } from "@/components/screens/gestion-usuarios";
import { GestionLanding } from "@/components/screens/gestion-landing";
import type { AuthenticatedUser } from "@/domain/entities/auth-user";
import type { LandingContent } from "@/domain/entities/landing-content";
import type { PrototypeData } from "@/domain/entities/prototype-data";

type ScreenProps = {
  data: PrototypeData;
  landing: LandingContent;
};

const SCREENS: Record<ScreenId, React.ComponentType<ScreenProps>> = {
  landing: ({ landing }) => <Landing landing={landing} />,
  login: () => <Login />,
  "registro-cliente": () => <RegistroCliente />,
  "dashboard-cliente": ({ data }) => <DashboardCliente data={data} />,
  mascotas: ({ data }) => <Mascotas data={data} />,
  "registro-mascota": () => <RegistroMascota />,
  "historial-mascota": ({ data }) => <HistorialMascota data={data} />,
  "agendar-cita": ({ data }) => <AgendarCita data={data} />,
  "mis-citas": ({ data }) => <MisCitas data={data} />,
  "dashboard-admin": ({ data }) => <DashboardAdmin data={data} />,
  "gestion-citas": ({ data }) => <GestionCitas data={data} />,
  "gestion-clientes": ({ data }) => <GestionClientes data={data} />,
  "gestion-servicios": ({ data }) => <GestionServicios data={data} />,
  "gestion-usuarios": ({ data }) => <GestionUsuarios data={data} />,
  "gestion-landing": ({ landing }) => <GestionLanding landing={landing} />,
};

function PrototypeScreens({
  data,
  landing,
}: {
  data: PrototypeData;
  landing: LandingContent;
}) {
  const { active } = useNav();
  const Screen = SCREENS[active];
  return <Screen data={data} landing={landing} />;
}

export function Prototype({
  data,
  landing,
  initialUser,
}: {
  data: PrototypeData;
  landing: LandingContent;
  initialUser: AuthenticatedUser | null;
}) {
  return (
    <NavProvider initialUser={initialUser}>
      <PrototypeScreens data={data} landing={landing} />
    </NavProvider>
  );
}
