import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Admin — Settings' }

export default async function AdminSettingsPage() {
  return (
    <div>
      <h1 className="font-display text-4xl text-black drop-shadow-[2px_2px_0px_#FF0000] uppercase mb-8">Settings</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white border-4 border-black shadow-[6px_6px_0px_#000] p-6">
          <h2 className="font-display text-2xl text-black mb-6 uppercase border-b-4 border-black pb-4">Shipping Settings</h2>
          <div className="space-y-6 mt-6">
            <div>
              <label className="text-sm text-black font-black uppercase tracking-wider mb-2 block">Free Shipping Threshold (EGP)</label>
              <input defaultValue="500" className="w-full bg-white border-4 border-black p-3 text-black font-bold focus:outline-none focus:ring-4 focus:ring-[#FFEA00] transition-all" />
            </div>
            <div>
              <label className="text-sm text-black font-black uppercase tracking-wider mb-2 block">Standard Shipping Cost (EGP)</label>
              <input defaultValue="50" className="w-full bg-white border-4 border-black p-3 text-black font-bold focus:outline-none focus:ring-4 focus:ring-[#FFEA00] transition-all" />
            </div>
            <button className="btn-primary w-full py-4 uppercase tracking-widest mt-4">Save Changes</button>
          </div>
        </div>
        
        <div className="bg-white border-4 border-black shadow-[6px_6px_0px_#000] p-6">
          <h2 className="font-display text-2xl text-black mb-6 uppercase border-b-4 border-black pb-4">Store Info</h2>
          <div className="space-y-6 mt-6">
            <div>
              <label className="text-sm text-black font-black uppercase tracking-wider mb-2 block">Store Name</label>
              <input defaultValue="Stickit" className="w-full bg-white border-4 border-black p-3 text-black font-bold focus:outline-none focus:ring-4 focus:ring-[#FFEA00] transition-all" />
            </div>
            <div>
              <label className="text-sm text-black font-black uppercase tracking-wider mb-2 block">Support Email</label>
              <input defaultValue="hello@stickit.store" className="w-full bg-white border-4 border-black p-3 text-black font-bold focus:outline-none focus:ring-4 focus:ring-[#FFEA00] transition-all" />
            </div>
            <button className="btn-primary w-full py-4 uppercase tracking-widest mt-4">Save Changes</button>
          </div>
        </div>
      </div>
    </div>
  )
}
