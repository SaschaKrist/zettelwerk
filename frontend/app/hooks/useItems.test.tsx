import axios from 'axios'
import { renderHook, waitFor } from '@testing-library/react'
import useItems from '@hooks/useItems'
jest.mock('axios');

const mockedAxios = axios as jest.Mocked<typeof axios>;
const axiosGetMock = [
    { 'name': 'Item 1', 'id': 1, 'bought': true },
    { 'name': 'Item 2', 'id': 2, 'bought': false }
];

describe('useItems hook', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        mockedAxios.get.mockResolvedValue({ data: axiosGetMock });
        mockedAxios.post.mockResolvedValue({ data: { 'name': 'Item 3', 'id': 3, 'bought': false } });
        mockedAxios.put.mockImplementation(
            (url: string, data?: unknown) => {
                const body = data as { bought: boolean };
                const id = Number(url.split('/').pop());

                return Promise.resolve({
                    data: {
                        name: `Item ${id}`,
                        id,
                        bought: body.bought,
                    },
                });
            }
        );
    });
    it('should initialize and  fetch items', async () => {
        const { result } = renderHook(() => useItems());
        expect(result.current.items).toEqual([]);
        await waitFor(() => {
            expect(result.current.items.length).toBe(2)
        });
        expect(mockedAxios.get).toHaveBeenCalledTimes(1);
        expect(result.current.items).toEqual(axiosGetMock);
    })
    it('should add a new item', async () => {
        const { result } = renderHook(() => useItems());
        await waitFor(() => {
            expect(result.current.items.length).toBe(2)
        });
        result.current.addItem('Item 3');
        await waitFor(() => {
            expect(result.current.items.length).toBe(3);
        });
        expect(result.current.items[2]).toEqual({ name: 'Item 3', id: 3, bought: false });
    })
    it('should toggle item bought status', async () => {
        const { result } = renderHook(() => useItems());
        await waitFor(() => {
            expect(result.current.items.length).toBe(2)
        });
        expect(result.current.items[1].bought).toBe(false);
        result.current.checkItem('2', true);
        await waitFor(() => {
            expect(result.current.items[1].bought).toBe(true);
        });
        expect(result.current.items[1]).toEqual({ name: 'Item 2', id: 2, bought: true });
        result.current.checkItem('2', false);
        await waitFor(() => {
            expect(result.current.items[1].bought).toBe(false);
        });
        expect(result.current.items[1]).toEqual({ name: 'Item 2', id: 2, bought: false });
    })

    // I skipped the remaining tests due to time constraints.I skipped the remaining tests due to time constraints.

})
