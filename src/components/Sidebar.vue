<template>
    <aside class="app-sidebar bg-body shadow">
        <!--begin::Sidebar Brand-->
        <div class="sidebar-brand">
          <!--begin::Brand Link-->
          <a href="/" class="brand-link">
            <!--begin::Brand Image-->
            <img
              src="./assets/img/euromedika-logo.png"
              alt="AdminLTE Logo"
              class="brand-image opacity-75 shadow"
            />
            <!--end::Brand Image-->
            <!--begin::Brand Text-->
            <span class="brand-text fw-light">Euromedica</span>
            <!--end::Brand Text-->
          </a>
          <!--end::Brand Link-->
        </div>
        <!--end::Sidebar Brand-->
        <!--begin::Sidebar Wrapper-->
        <div class="sidebar-wrapper">
          <nav class="mt-2">
            <!--begin::Sidebar Menu-->
            <ul class="nav sidebar-menu flex-column" data-lte-toggle="treeview" role="navigation" aria-label="Main navigation"
              data-accordion="false" id="navigation">
              <li class="nav-item">
                <!-- <router-link href="/" class="nav-link active"> -->
                <router-link to="/" class="nav-link">
                  <i class="nav-icon bi bi-house"></i>
                  <p>Dashboard</p>
                </router-link>
              </li>
              <li class="nav-item">
                <!-- <router-link href="./checkin.html" class="nav-link"> -->
                <router-link to="/hello" class="nav-link">
                  <i class="nav-icon bi bi-check-lg"></i>
                  <p>Check In</p>
                </router-link>
              </li>
              <li class="nav-item">
                <a href="./vouchers.html" class="nav-link">
                  <i class="nav-icon bi bi-ticket-perforated"></i>
                  <p>Vouchers</p>
                </a>
              </li>
              <li class="nav-item">
                <a href="./vouchercodes.html" class="nav-link">
                  <i class="nav-icon bi bi-asterisk"></i>
                  <p>Voucher Codes</p>
                </a>
              </li>
            </ul>
            <!--end::Sidebar Menu-->
          </nav>
        </div>
        <!--end::Sidebar Wrapper-->
      </aside>
</template>