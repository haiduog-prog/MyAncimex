export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Tổng quan</h1>
        <p className="text-foreground/60 mt-1">
          Chào mừng trở lại trang quản trị ANC Việt Nam.
        </p>
      </div>

      {/* Placeholder Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Sản phẩm", value: "0", color: "bg-primary/10 text-primary" },
          { label: "Đơn hàng", value: "0", color: "bg-action/10 text-action" },
          { label: "Danh mục", value: "0", color: "bg-highlight/10 text-highlight-foreground" },
          { label: "Nhãn hàng", value: "0", color: "bg-green-100 text-green-700" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-2xl p-6 shadow-sm border border-border/50"
          >
            <p className="text-sm font-medium text-foreground/60">{stat.label}</p>
            <p className="text-4xl font-bold mt-2 text-foreground">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
