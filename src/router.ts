import { createBrowserRouter } from "react-router-dom";
import { MainLayout } from "./layouts/MainLayout";
import { ExceptionView } from "./modules/execption/ExceptionView";
import { HomeView } from "./modules/home/HomeShowView";


export const router = createBrowserRouter([
    {   
        Component: MainLayout,
		ErrorBoundary: ExceptionView,
        children: [
            {
                index: true,
                path: "/",
                Component: HomeView
            },
			{
				path: 'bookings/create',
					lazy: async () => {
					const module = await import('./modules/booking/BookingCreateView')
					return { Component: module.BookingCreateView}
				},
			},
			
        ]
    },
	{
		path: '*',
			lazy: async () => {
			const module = await import('./modules/not-found/NotFoundView')
			return { Component: module.NotFoundView}
		},
	},
])