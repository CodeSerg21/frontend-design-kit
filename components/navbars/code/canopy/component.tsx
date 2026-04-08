// CanopyNavbar
// Source: https://www.canopyservicing.com/
// Category: navbars
// Auto-extracted from production site

export function CanopyNavbar() {
  return (
  <nav className="flex flex-col gap-3 overflow-visible">
    <div className="relative">
      <div className="absolute -left-6 top-3 flex flex-col items-center gap-4">
        <div className="top-1/2 size-1.5 -translate-y-1/2 transform rounded-full bg-blue">
        </div>
        <div className="h-full w-px bg-gradient-to-b from-black/15" style={{"height":"0"}}>
          <div className="sticky top-0 flex h-16 w-px bg-gradient-to-b from-[#3E60ED]/0 via-[#3E60ED] to-[#3E60ED]/0" style={{"transform":"none"}}>
          </div>
          <div className="bg-gradient-to-bx from-black/15x bg-[red]x h-[100%] w-px">
          </div>
        </div>
      </div>
      <a className="block w-full text-sm text-black/40 transition-colors !text-black" href="#collateral-management">Collateral Management</a>
    </div>
    <div className="relative">
      <a className="block w-full text-sm text-black/40 transition-colors" href="#canopy-connect">Canopy Connect</a>
    </div>
    <div className="relative">
      <a className="block w-full text-sm text-black/40 transition-colors" href="#datadirect">DataDirect</a>
    </div>
    <div className="relative">
      <a className="block w-full text-sm text-black/40 transition-colors" href="#loanlab">LoanLab</a>
    </div>
    <div className="relative">
      <a className="block w-full text-sm text-black/40 transition-colors" href="#preview">Preview</a>
    </div>
    <div className="relative">
      <a className="block w-full text-sm text-black/40 transition-colors" href="#safeguard">SafeGuard</a>
    </div>
  </nav>
  )
}
