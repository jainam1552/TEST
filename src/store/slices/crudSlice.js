import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { crudAPI } from '../../api/api'

export const fetchRecords = createAsyncThunk(
  'crud/fetchRecords',
  async (_, { rejectWithValue }) => {
    try {
      const response = await crudAPI.getAll()
      return response
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch records'
      )
    }
  }
)

export const fetchRecordById = createAsyncThunk(
  'crud/fetchRecordById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await crudAPI.getById(id)
      return response
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch record'
      )
    }
  }
)

export const createRecord = createAsyncThunk(
  'crud/createRecord',
  async (data, { rejectWithValue }) => {
    try {
      const response = await crudAPI.create(data)
      return response
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to create record'
      )
    }
  }
)

export const updateRecord = createAsyncThunk(
  'crud/updateRecord',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await crudAPI.update(id, data)
      return response
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to update record'
      )
    }
  }
)

export const deleteRecord = createAsyncThunk(
  'crud/deleteRecord',
  async (id, { rejectWithValue }) => {
    try {
      await crudAPI.delete(id)
      return id
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to delete record'
      )
    }
  }
)

const crudSlice = createSlice({
  name: 'crud',
  initialState: {
    records: [],
    total: 0,
    selectedRecord: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearError: (state) => {
      state.error = null
    },
    clearSelectedRecord: (state) => {
      state.selectedRecord = null
    },
    setSelectedRecord: (state, action) => {
      state.selectedRecord = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRecords.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchRecords.fulfilled, (state, action) => {
        state.loading = false
        state.records = action.payload.users || []
        state.total = action.payload.total || action.payload.users?.length || 0
      })
      .addCase(fetchRecords.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(fetchRecordById.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchRecordById.fulfilled, (state, action) => {
        state.loading = false
        state.selectedRecord = action.payload
      })
      .addCase(fetchRecordById.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(createRecord.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(createRecord.fulfilled, (state, action) => {
        state.loading = false
        state.records.push(action.payload)
        state.total = state.records.length
      })
      .addCase(createRecord.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(updateRecord.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(updateRecord.fulfilled, (state, action) => {
        state.loading = false
        const index = state.records.findIndex(
          (r) => r.id === action.payload.id
        )
        if (index !== -1) {
          state.records[index] = action.payload
        }
        if (state.selectedRecord?.id === action.payload.id) {
          state.selectedRecord = action.payload
        }
      })
      .addCase(updateRecord.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(deleteRecord.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(deleteRecord.fulfilled, (state, action) => {
        state.loading = false
        state.records = state.records.filter((r) => r.id !== action.payload)
        state.total = state.records.length
        if (state.selectedRecord?.id === action.payload) {
          state.selectedRecord = null
        }
      })
      .addCase(deleteRecord.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const { clearError, clearSelectedRecord, setSelectedRecord } =
  crudSlice.actions
export default crudSlice.reducer

