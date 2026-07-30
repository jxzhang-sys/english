import { TabBar } from "./TabBar";

export function PhoneShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="device-stage">
      <div className="phone">
        <div className="phone-screen" id="phone-screen">
          <div className="app">
            <div className="app-scroll">{children}</div>
            <TabBar />
          </div>
        </div>
      </div>
    </div>
  );
}
