#![no_std]

use soroban_sdk::{contract, contractimpl, contracttype, Env, String, Vec};

#[contract] // 🔥 ESTA LÍNEA FALTABA
pub struct ShareCar;

#[contracttype]
pub enum DataKey {
    Autos,
}

#[contractimpl]
impl ShareCar {

    // 🚗 Registrar auto
    pub fn registrar_auto(env: Env, nombre: String) {
        let mut autos: Vec<String> = env
            .storage()
            .instance()
            .get(&DataKey::Autos)
            .unwrap_or(Vec::new(&env));

        autos.push_back(nombre);

        env.storage().instance().set(&DataKey::Autos, &autos);
    }

    // 📊 Obtener autos
    pub fn obtener_autos(env: Env) -> Vec<String> {
        env.storage()
            .instance()
            .get(&DataKey::Autos)
            .unwrap_or(Vec::new(&env))
    }

    // 🔄 Reset
    pub fn reset(env: Env) {
        let autos: Vec<String> = Vec::new(&env);
        env.storage().instance().set(&DataKey::Autos, &autos);
    }
}
