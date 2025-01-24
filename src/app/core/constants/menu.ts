import { MenuItem } from '../models/menu.model';

export class Menu {
  public static pages: MenuItem[] = [
    {
      group: '',
      separator: false,
      items: [
        {
          icon: 'assets/icons/heroicons/outline/approved_car.svg',
          label: 'لیست خودروهای مجاز',
          route: '/parking/allowedListCar',
          
        },
        {
          icon: 'assets/icons/heroicons/outline/car-vehicle-new-icon.svg',
          label: 'ثبت خودرو جدید',
          route: '/parking/registrationCar',
        
        },
        {
          icon: 'assets/icons/heroicons/outline/garage-icon.svg',
          label: 'ورود و خروج خوردو',
          route: '/parking/entryexit',
        
        },
        {
          icon: 'assets/icons/heroicons/outline/report.svg',
          label: 'گزارش',
          route: '/parking/report',
        
        },
        {
          icon: 'assets/icons/heroicons/outline/history.svg',
          label: 'تاریخچه',
          route: '/parking/history',
       
        },
      ],
    },
   
   
  ];
}
