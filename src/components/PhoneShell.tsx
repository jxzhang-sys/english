import { StatusBar } from "./StatusBar";
import { TabBar } from "./TabBar";

export function PhoneShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="device-stage">
      <div className="phone">
        <div className="phone-screen" id="phone-screen">
          <StatusBar />
          <div className="app">
            <div className="app-scroll">{children}</div>
            <TabBar />
          </div>
          <div className="home-indicator" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
