import axios from 'axios';
import { CONDUCTOR_API_BASE, GTFS_API_BASE } from '../config';


// Using a proxy or direct call? 
// The user provided curl commands. 
// Note: gtfs-inmem is on sandbox (api.sandbox.moving.tech), conductor stats is on prod (api.moving.tech).
// We'll use axios instances for each if needed, or just helpers.

const gtfsApi = axios.create({
    baseURL: GTFS_API_BASE,
    headers: {
        'accept': 'application/json, text/plain, */*',
        'origin': 'https://conductor.chennaione.in' // Mimicking the curl command origin to avoid CORS issues if possible, though browser enforces origin.
    }
});

const conductorApi = axios.create({
    baseURL: CONDUCTOR_API_BASE,
    headers: {
        'accept': 'application/json;charset=utf-8'
    }
});

export interface ConductorStats {
    activeCount: number;
    busNo: string;
    mtdRevenue: number;
    mtdTickets: number;
    newUsersMtd: number;
    newUsersToday: number;
    yesterdayRevenue: number;
    yesterdayTickets: number;
    // Note: API response showed "yesterdayRevenue", but UI shows "Today" and "This Month".
    // The curl response example has "mtdRevenue", "mtdTickets", "newUsersMtd", "newUsersToday".
    // It also has "yesterdayRevenue", "yesterdayTickets".
    // The UI image 1 shows "Today" with "Tickets: 0", "Revenue: 0".
    // The UI image 2 shows "This Month" with "Tickets 0", "Revenue 0".
    // We'll map accordingly.
    // Wait, the API response example had "activeCount", "busNo".
}

export interface ConductorTokenResponse {
    token_no: string;
    first_name: string;
    last_name: string;
    mobile_no: string;
    depot_name: string;
}

export const getConductorToken = async (
    phoneNumber: string
): Promise<ConductorTokenResponse> => {
    try {
        const response = await gtfsApi.get<ConductorTokenResponse>(
            `/getConductor/byNumber/${phoneNumber}`
        );

        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 404) {
            throw new Error('UNREGISTERED');
        }
        throw error;
    }
};

export const getConductorStats = async (conductorToken: string): Promise<ConductorStats> => {
    const response = await conductorApi.get('/stats/summary', {
        params: { conductor_token: conductorToken }
    });
    return response.data;
};
