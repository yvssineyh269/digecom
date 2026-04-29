export default function Announcement() {
  return (
    <div className="bg-linear-to-br from-blue-500 via-purple-500 to-primary">
      <div className="px-4 py-4 sm:px-6 lg:px-8 mx-auto">
        <div className="grid justify-center md:grid-cols-2 md:justify-between md:items-center gap-2">
          <div className="text-center md:text-start">
            <p className="text-xs text-white/80 uppercase">DigEcom</p>
            <p className="mt-1 text-white font-medium">
              Le site est actuellement en maintenance. Nous nous excusons pour
              la gêne occasionnée et reviendrons bientôt.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
