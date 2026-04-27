import { PostgresSaver } from "@langchain/langgraph-checkpoint-postgres"
import { PostgresStore } from "@langchain/langgraph-checkpoint-postgres/store"
import { config } from "../config.ts"

export type MemoryService = {
    checkpointer: PostgresSaver
    store: PostgresStore
}

export async function createMemoryService(): Promise<MemoryService>{
    const dbUri = config.memory.dbUri

    // O store persiste dados de configuração, mais longo prazp
    const store = PostgresStore.fromConnString(dbUri)
    // O saver serve para armazenar dados da sessão, curto prazo
    const checkpointer = PostgresSaver.fromConnString(dbUri)

    await store.setup()
    await checkpointer.setup()

    console.log(`Memória configurada: PostgresSQL`)
    
    return {
        checkpointer,
        store
    }
}