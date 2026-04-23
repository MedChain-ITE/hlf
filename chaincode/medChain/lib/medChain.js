/* SPDX-License-Identifier: Apache-2.0 */
'use strict';

const { Contract } = require('fabric-contract-api');

class MedChain extends Contract {

    /* ---------------- Init Ledger ---------------- */

    async initLedger(ctx) {
        console.info('============= START : Initialize Ledger ===========');
        console.info('============= END : Initialize Ledger ===========');
    }

    /* ---------------- Create Medical Record ---------------- */
    /**
     * createMedicalRecord
     * Same structure as createMedicalRecord
     */
    async createMedicalRecord(
        ctx,
        id,
        patientId,
        patientName,
        dob,
        gender,
        diagnosis,
        treatment,
        hospitalId,
        doctorName,
        ipfsCid
    ) {
        try {
            const medicalRecord = {
                docType: 'medicalRecord',
                patientId,
                patientName,
                dob,
                gender,
                diagnosis,
                treatment,
                hospitalId,
                doctorName,
                ipfsCid,
            };

            await ctx.stub.putState(
                id,
                Buffer.from(JSON.stringify(medicalRecord))
            );
        } catch (error) {
            console.log('error', error);
            throw error;
        }
    }

    /* ---------------- List All Medical Records ---------------- */

    async allList(ctx) {
        try {
            let queryString = {
                selector: {
                    docType: 'medicalRecord'
                }
            };

            let iterator = await ctx.stub.getQueryResult(
                JSON.stringify(queryString)
            );

            let data = await this.filterQueryData(iterator);
            return JSON.parse(data);
        } catch (error) {
            console.log('error', error);
            throw error;
        }
    }
    /* ---------------- Get One Medical Record ---------------- */

    async getMedicalRecord(ctx, id) {
        const recordAsBytes = await ctx.stub.getState(id);
        if (!recordAsBytes || recordAsBytes.length === 0) {
            throw new Error(`Medical record with ID ${id} does not exist`);
        }
        return recordAsBytes.toString();
    }


    /* ---------------- Query Helper ---------------- */

    async filterQueryData(iterator) {
        const allResults = [];

        while (true) {
            const res = await iterator.next();

            if (res.value && res.value.value.toString()) {
                const Key = res.value.key;
                let Record;

                try {
                    Record = JSON.parse(res.value.value.toString('utf8'));
                } catch (err) {
                    Record = res.value.value.toString('utf8');
                }

                allResults.push({ Key, Record });
            }

            if (res.done) {
                await iterator.close();
                return JSON.stringify(allResults);
            }
        }
    }
}

module.exports = MedChain;
